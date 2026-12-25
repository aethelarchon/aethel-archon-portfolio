"use client";
export default function Error({ reset }: { reset: () => void }) { return <main id="main" className="wrap py-32"><h1 className="h2">This page didn’t load</h1><button className="btn mt-8" onClick={reset}>Try again</button></main>; }
