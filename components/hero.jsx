import React from 'react'

export default function Hero({ searchText, setSearchText, handleSearch }) {
    return (
        <section className="hero">
            <div className="hero__content">
                <h1 className="hero__title">How&apos;s the sky looking today?</h1>

                <div className="hero__search">
                    <input
                        className="hero__textbox"
                        type="text"
                        name="search"
                        id="txtSearch"
                        placeholder="Search for a place..."
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <button
                        id="btnSearch"
                        className="hero__button"
                        type="submit"
                        onClick={() => handleSearch()}
                    >
                        Search
                    </button>
                </div>
            </div>
        </section>
    )
}
