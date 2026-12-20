const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, addSetOfBlogs } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    // Empty the db
    await request.post('http://localhost:3003/api/testing/reset')

    // Create a user for the backend
    const newUser = {
      username: 'test_case_user',
      name: "Test Case User",
      password: 'test_case_pw'
    }
    await request.post('http://localhost:3003/api/users', {
      data: newUser
    })

    await page.goto('http://localhost:5173/login')
  })

  test('Login form is shown', async ({ page }) => {
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'login' })).toBeVisible()
  })

  describe('Login', () => {
    test('Login succeeds with the correct username/password combination',
      async ({ page }) => {
        await loginWith(page, 'test_case_user', 'test_case_pw')

        await expect(page.getByRole('button', { name: 'logout' })).toBeVisible()
      })

    test('Login fails if the username/password is incorrect', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrong')

      await expect(page.getByText('wrong credentials')).toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'test_case_user', 'test_case_pw')
    })

    test('a new blog can be created', async ({ page }) => {
      await expect(page).toHaveURL('http://localhost:5173/')
      await page.getByRole('link', { name: 'new blog' }).click()
      await expect(page).toHaveURL('http://localhost:5173/create')

      await page.getByLabel('title').fill('A title')
      await page.getByLabel('author').fill('An author')
      await page.getByLabel('url').fill('https://www.example.com')
      await page.getByRole('button', { name: 'create' }).click()

      await expect(page.getByText('a new blog A title by An author added')).toBeVisible()
      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByRole('link', { name: 'A title by An author' })).toBeVisible()
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'A Liked Title', 'A liked author', 'https://www.example.com')
      await expect(page).toHaveURL('http://localhost:5173/')

      await page.getByRole('link', { name: 'A Liked Title by A liked author' }).click()
      await expect(page).toHaveURL(/http:\/\/localhost:5173\/blogs\/.*/)
      await expect(page.getByText('A Liked Title by A liked author').last()).toBeVisible()
      await expect(page.getByText('https://www.example.com')).toBeVisible()

      await expect(page.getByText('likes 0').last()).toBeVisible()
      await page.getByRole('button', { name: 'like' }).last().click()
      await expect(page.getByText('likes 1').last()).toBeVisible()
    })

    test('a blog can be deleted', async ({ page }) => {
      await createBlog(page, 'A Title to Delete', 'An author to Delete', 'https://www.example.com')
      await expect(page).toHaveURL('http://localhost:5173/')
      await page.getByRole('link', { name: 'A Title to Delete by An author to Delete' }).click()

      const blog = page.locator('.blog').last()
      page.on('dialog', dialog => dialog.accept())
      await blog.getByRole('button', { name: 'remove' }).click()

      await expect(blog).toHaveCount(0)
    })

    //     test("only the user who added the blog sees the delete button", async ({ page, request }) => {
    //       await createBlog(page, 'A Title you cant delete', 'An author you cant delete', 'https://www.example.com')
    //       await page.getByRole('button', { name: 'logout' }).click()

    //       const newUser = {
    //         username: 'test_case_user_2',
    //         name: "Test Case User 2",
    //         password: 'test_case_pw_2'
    //       }
    //       await request.post('http://localhost:3003/api/users', {
    //         data: newUser
    //       })
    //       await loginWith(page, 'test_case_user_2', 'test_case_pw_2')

    //       const blog = page.locator('.blog').last()

    //       await expect(blog).toContainText('A Title you cant delete')
    //       await expect(blog).toContainText('An author you cant delete')
    //       await expect(blog.getByRole('button', { name: 'remove' })).toBeHidden()
    //     })

    //     test('blogs are ordered according to likes', async ({ page }) => {
    //       await addSetOfBlogs(page)

    //       const blogs = page.locator('.blog')
    //       const likes = await blogs.evaluateAll(blogs => blogs.map(blog => parseInt(blog.querySelector('.likes').textContent.split(' ')[1])))
    //       const sortedLikes = [...likes].sort((a, b) => b - a)
    //       expect(likes).toEqual(sortedLikes)

    // })
  })
})

