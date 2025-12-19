import React from 'react'

export default function ServiceDetailPage({params}) {
    const id = params.id;
  return (
    <div>
        <h1>ServiceDetailPage</h1>
        <p>ID: {id}</p>
    </div>
  )
}
