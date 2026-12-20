import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
    providedIn: 'root',
})
export class MenuService {
    private menuItems: MenuItem[] = [
        {
            id:1,
            name: 'Edamame',
            description: 'Steamed young soybeans with sea salt.',
            price: 5.50,
            category: 'Vorspeisen',
            image: 'assets/images/edamame.jpg',
            ingredients:[
                {
                    id:1,
                    name: 'Soybeans',
                    allergens:[
                        {id:1, name: 'Soy'}
                    ],
                },
                // * end ingredient id 1
                {
                     id:2,
                    name: 'Sea salt',
                    allergens:[],
                },
                // * end ingredient id 2

            ],
            // * end ingredients 'Edamame'
            available: true,
        },
        // * end 'Edamame' object
        {
            id:2,
            name: 'Miso Ramen',
            description: 'Japanese noodle soup with miso broth.',
            price: 14.90,
            category: 'Hauptspeisen',
            image: 'assets/images/miso-ramen.jpg',
            ingredients:[
                {
                    id:3,
                    name: 'Ramen noodles',
                    allergens:[
                        {id:2, name: 'Gluten'}
                    ],
                },
                // * end ingredient id 3
                {
                     id:4,
                    name: 'Miso paste',
                    allergens:[
                        {id:1, name: 'Soy'}
                    ],
                },
                // * end ingredient id 4
            ],
            // * end ingredients 'Miso Ramen'
            available: true,
        },
    ];

    getMenuItems(): MenuItem[]{
        return this.menuItems;
    }
}
