import { DarkMode, LightMode } from '@mui/icons-material';
import { AppBar, IconButton, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';
import type { Product } from '../../types/product';

type Props = {
    toggleDarkMode: () => void;
    darkMode: boolean;
}

export default function Navbar({ toggleDarkMode, darkMode }: Props) {
    const [products, setProducts] = useState<Product[]>([]);

    const addProduct = () => {
        setProducts(prev => [...prev, {
            id: prev.length + 1,
            name: 'product' + prev.length + 1,
            price: (prev.length * 100) + 100,
            quantityInStock: 100,
            description: 'test',
            pictureUrl: 'https://picsum.photo/200',
            type: 'test',
            brand: 'test',
        }])
    }

    return (
        <AppBar>
            <Toolbar>
                <Typography variant='h6'>RE-STORE</Typography>
                <IconButton onClick={toggleDarkMode}>
                    {darkMode ? <DarkMode /> : <LightMode sx={{ color: 'yellow' }} />}
                </IconButton>
            </Toolbar>
        </AppBar>
    )
}
