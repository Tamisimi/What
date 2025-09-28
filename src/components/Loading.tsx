import React from 'react';

export default function Loading() {
    return (
        <div className='loader-container'>
            <div className='loading'></div>
            <style>{`
                .loader-container {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100vh;
                    z-index: 9999;
                    background-color: rgba(0, 0, 0, 0.5); 
                    display: flex;           
                    align-items: center;      
                    justify-content: center;    
                }

                .loading {
                    height: 80px;
                    width: 80px;
                    border-radius: 50%;
                    border: 5px solid #5d9fdf;
                    border-top: 5px solid transparent;
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}