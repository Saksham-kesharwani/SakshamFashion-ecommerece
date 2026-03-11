import React from 'react'
import { Link } from 'react-router-dom'
import { FaTshirt, FaShoppingBag } from 'react-icons/fa'
import { GiPoloShirt, GiTrousers, GiUnderwearShorts, GiSleevelessJacket, GiHoodie, GiDress } from 'react-icons/gi'
import styles from './Categ.module.css'

function Categ({ name }) {
    const getIcon = (categoryName) => {
        const lowerName = categoryName.toLowerCase()
        if (lowerName.includes('t-shirt')) return <FaTshirt className={styles.icon} />
        if (lowerName.includes('shirt')) return <GiPoloShirt className={styles.icon} />
        if (lowerName.includes('jeans') || lowerName.includes('pants')) return <GiTrousers className={styles.icon} />
        if (lowerName.includes('short')) return <GiUnderwearShorts className={styles.icon} />
        if (lowerName.includes('jacket') || lowerName.includes('sweater')) return <GiSleevelessJacket className={styles.icon} />
        if (lowerName.includes('hoodie')) return <GiHoodie className={styles.icon} />
        if (lowerName.includes('dress') || lowerName.includes('skirt')) return <GiDress className={styles.icon} />

        return <FaShoppingBag className={styles.icon} />
    }

    return (
        <Link to={`/products?category=${encodeURIComponent(name)}`} className={styles.categ}>
            <div className={styles.image}>
                {getIcon(name)}
            </div>
            <span className={styles.name}>{name}</span>
        </Link>
    )
}

export default Categ