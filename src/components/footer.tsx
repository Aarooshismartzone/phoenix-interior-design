import React from 'react'

export default function footer() {
    return (
        <footer className="border-t border-night-line bg-night px-5 py-8 text-on-night sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
                <div>
                    <p className="font-display text-lg">
                        Phoenix Interior Design Studio
                    </p>
                    <p className="mt-2 text-xs text-night-muted">
                        Designed to Inspire. Created to Last.
                    </p>
                </div>

                <p className="text-xs text-night-muted">
                    © {new Date().getFullYear()} Phoenix Interior Design Studio.
                    All rights reserved.
                </p>
            </div>
        </footer>
    )
}
