import React from 'react';
import '../pages/SimpleLaw.css';

const NewFooter = () => {
    return (
        <footer>
            <div className="container">
                <p><strong>Fowler Baker Shade PLLC</strong></p>
                <p>130 E Market St, Johnson City, TN 37604</p>
                <p>801F Sunset Drive, Suite 2, Johnson City, TN 37604</p>
                <p>Phone: (423) 929-3000</p>
                <p style={{ marginTop: '20px' }}>&copy; {new Date().getFullYear()} Fowler Baker Shade PLLC. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default NewFooter;
