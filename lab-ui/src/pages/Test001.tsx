import { useEffect, useState, type FormEvent } from 'react'
import './Test001.css'

// INTERFACE: Post
// Describes the post fields this page reads from the API response.
interface Post {
  id: number
  title: string
  body: string
}

function Test001() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [limitInput, setLimitInput] = useState('5')
  const [requestLimit, setRequestLimit] = useState(5)
  const [requestVersion, setRequestVersion] = useState(0)
  const [validationError, setValidationError] = useState<string | null>(null)

  const requestUrl =
    `https://jsonplaceholder.typicode.com/posts?_limit=${requestLimit}`

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(requestUrl, {
          method: 'GET',
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const loadedPosts: Post[] = await response.json()
        setPosts(loadedPosts)
      }
      catch (requestError) {
        if (controller.signal.aborted) return

        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Something went wrong while loading posts.',
        )
      }
      finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    void loadPosts()
    return () => controller.abort()
  }, [requestLimit, requestUrl, requestVersion])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextLimit = Number(limitInput)
    if (!Number.isInteger(nextLimit) || nextLimit < 1 || nextLimit > 20) {
      setValidationError('Enter a whole number from 1 to 20.')
      return
    }

    setValidationError(null)
    setRequestLimit(nextLimit)
    setRequestVersion((currentVersion) => currentVersion + 1)
  }

  return (
    <section className="page-content test001-page">
      <p className="page-eyebrow">API BASICS · LESSON 01</p>
      <h1>Fetch some posts</h1>
      <p className="page-description">
        Choose how many posts to request. The page shows the exact GET request
        sent to JSONPlaceholder before displaying the response.
      </p>

      <form className="request-controls" onSubmit={handleSubmit}>
        <label htmlFor="post-limit">Number of posts</label>
        <div className="request-controls-row">
          <input
            id="post-limit"
            type="number"
            min="1"
            max="20"
            value={limitInput}
            onChange={(event) => setLimitInput(event.target.value)}
          />
          <button type="submit">Send request</button>
        </div>
        {validationError && <p className="request-error" role="alert">{validationError}</p>}
      </form>

      <dl className="request-details">
        <div>
          <dt>Method</dt>
          <dd>GET</dd>
        </div>
        <div>
          <dt>URL</dt>
          <dd><code>{requestUrl}</code></dd>
        </div>
      </dl>

      <p className="request-code">
        <code>{`fetch('${requestUrl}', { method: 'GET' })`}</code>
      </p>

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