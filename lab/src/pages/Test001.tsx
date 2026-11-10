/* ==============================
FILE: Test001.tsx

FILE NOTES
- Demonstrates fetching posts from JSONPlaceholder API.
- Limits the number of posts to 5.
====================================*/

import { useEffect, useState } from 'react'
import './Test001.css'

// INTERFACE: Post
// Describes the post fields this page reads from the API response.
interface Post {
  id: number
  title: string
  body: string
}

function Test001() {

  // STEP 01: Store the results and request status for React to render.
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // STEP 02: Start the request when the page appears; cancel it if we leave.
  useEffect(() => {
    const controller = new AbortController()

    // STEP 03: Request the posts, check the HTTP status, and read the JSON.
    async function loadPosts() {
      try {

        // 3a: initiate the fetch request
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5',
          { signal: controller.signal },
        )

        // 3b: occurs if bad response status - will error out
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const loadedPosts: Post[] = await response.json()
        setPosts(loadedPosts)

      }

    // STEP 04  : Save request errors so the page can show an error message. 
      catch (requestError) {
        if (controller.signal.aborted) return

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Something went wrong while loading posts.',
        )
      } 

    // STEP 05: Stop showing the loading message when the request finishes.
      finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    void loadPosts()
    return () => controller.abort()
  }, [])

{/* STEP 06: Render loading, error, empty, or successful results. */}
  return (
    <section className="page-content test001-page">
      <p className="page-eyebrow">API BASICS · LESSON 01</p>
      <h1>Fetch some posts</h1>
      <p className="page-description">
        This page requests five posts from JSONPlaceholder and displays the result.
      </p>

      <p className="request-label">GET /posts?_limit=5</p>

      {isLoading && <p className="request-status" role="status">Loading posts...</p>}
      {error && <p className="request-error" role="alert">Could not load posts: {error}</p>}
      {!isLoading && !error && posts.length === 0 && (
        <p className="request-status">The API returned no posts.</p>
      )}

      {!isLoading && !error && posts.length > 0 && (
        <ul className="post-list" aria-label="Posts returned by the API">
          {posts.map((post) => (
            <li className="post-item" key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Test001