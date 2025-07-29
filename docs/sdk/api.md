---
sidebar_position: 5
---

# API Reference

import React, { useEffect } from 'react';

export default function RedirectToNewTab() {
  useEffect(() => {
    // Open in a new tab and leave this page alone
    window.open('/sdk/api/', '_blank', 'noopener');
  }, []);

  return (
    <>
      <p>
        The API Reference doc should have opened in a new tab.
        If not, <a href="/sdk/api/" target="_blank" rel="noopener">click here</a>.
      </p>

    <div
      style={{
        backgroundColor: '#fff3cd',
        padding: '1em',
        borderLeft: '4px solid #ffc107',
        borderRadius: '4px',
        marginTop: '1em',
        fontSize: '0.95rem',
      }}
    >
      <strong>💬 Need more help?</strong><br />
      Click the <strong>"Ask AI"</strong> button in the <em>bottom right corner</em> of this page
      and ask our AI agent to validate your use case (and write the code for you)!
    </div>
    </>
  );
}