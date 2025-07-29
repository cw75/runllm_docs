---
sidebar_position: 5
---

# API Reference

import React, { useEffect } from 'react';

export default function RedirectPage() {
  useEffect(() => {
    window.location.href = '/sdk/api/';
  }, []);

  return null;
}