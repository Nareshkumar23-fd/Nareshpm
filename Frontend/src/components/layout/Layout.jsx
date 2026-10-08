import React from 'react'
import NavBar from '../common/NavBar'
import Footer from '../common/Footer'
import PortfolioPages from '../../router/PortfolioPages.jsx'

const Layout = () => {
    return (
        <>
            <NavBar />
            <PortfolioPages />
            <Footer />
        </>
    )
}

export default Layout