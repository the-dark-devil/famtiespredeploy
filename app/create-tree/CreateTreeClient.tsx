"use client"

import { useMemo, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function CreateTreeClient() {
  const router = useRouter()
  const [name, setName] = useState('The Rahman Family')
  const [description, setDescription] = useState('A family tree for preserving names, stories, and generations.')
  const [message, setMessage] = useState('')

  const summary = useMemo(
    () => [
      { label: 'Tree name', value: name || 'Untitled tree' },
      { label: 'Description', value: description || 'No description yet' },
      { label: 'Visibility', value: 'Private by default' },
    ],
    [name, description],
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('Tree drafted successfully. You can continue from the preview below.')
    router.push('/view-tree')
  }

  return (
    <section className="section section-split">
      <div className="split-card">
        <span className="eyebrow">Create tree</span>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            className="input"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Tree name"
            required
          />
          <textarea
            className="input textarea"
            rows={4}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Short description"
            required
          />
          <button className="button button-primary" type="submit">
            Save and continue
          </button>
          {message ? <p className="success-text">{message}</p> : null}
        </form>
      </div>

      <div className="split-card accent-card">
        <span className="eyebrow">Live preview</span>
        <h2>{name}</h2>
        <p>{description}</p>
        <div className="summary-list">
          {summary.map((item) => (
            <div key={item.label} className="summary-item">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
