const comicsData = [
    {
        id: '001',
        title: 'The Amazing Spider-Man #1',
        publisher: 'Marvel',
        character: 'Spider-Man',
        genre: 'Superhero',
        price: 4.99,
        releaseDate: '2024-01-15',
        coverImage: 'https://mlpnk72yciwc.i.optimole.com/cqhiHLc.IIZS~2ef73/w:auto/h:auto/q:75/https://bleedingcool.com/wp-content/uploads/2022/04/asmcover.jpg',
        synopsis: 'Peter Parker faces his greatest challenge yet as a new villain emerges from the shadows, threatening everything he holds dear. This landmark issue marks a new era for the web-slinger!',
        creators: {
            writer: 'Stan Lee',
            artist: 'Steve Ditko',
            colorist: 'John Romita Sr.'
        },
        pages: 32,
        rating: 4.8
    },
    {
        id: '002',
        title: 'Batman: The Dark Knight Returns',
        publisher: 'DC',
        character: 'Batman',
        genre: 'Superhero',
        price: 16.99,
        releaseDate: '2024-02-01',
        coverImage: 'https://mediaproxy.tvtropes.org/width/1200/https://static.tvtropes.org/pmwiki/pub/images/batman__the_dark_knight_returns.jpg',
        synopsis: 'In a dystopian future, an aging Bruce Wayne comes out of retirement to don the cape and cowl one last time. Frank Miller\'s masterpiece redefines the Dark Knight.',
        creators: {
            writer: 'Frank Miller',
            artist: 'Frank Miller',
            colorist: 'Lynn Varley'
        },
        pages: 224,
        rating: 4.9
    },
    {
        id: '003',
        title: 'The Walking Dead #1',
        publisher: 'Image',
        character: 'Rick Grimes',
        genre: 'Horror',
        price: 9.99,
        releaseDate: '2024-01-20',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.feKlqxY9hxPoTK7RaKEU-gHaLi?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Rick Grimes awakens from a coma to find the world overrun by the undead. The beginning of the epic survival horror series that changed comics forever.',
        creators: {
            writer: 'Robert Kirkman',
            artist: 'Tony Moore',
            colorist: 'Tony Moore'
        },
        pages: 28,
        rating: 4.7
    },
    {
        id: '004',
        title: 'X-Men: Days of Future Past',
        publisher: 'Marvel',
        character: 'X-Men',
        genre: 'Superhero',
        price: 14.99,
        releaseDate: '2024-02-10',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.i2BmI0_vPET5_HDzRZ5eRgHaMJ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'A dystopian future where mutants are hunted to near-extinction. Kitty Pryde must send her consciousness back in time to prevent a catastrophic event.',
        creators: {
            writer: 'Chris Claremont',
            artist: 'John Byrne',
            colorist: 'Terry Austin'
        },
        pages: 104,
        rating: 4.9
    },
    {
        id: '005',
        title: 'Watchmen #1',
        publisher: 'DC',
        character: 'Watchmen',
        genre: 'Superhero',
        price: 19.99,
        releaseDate: '2024-02-05',
        coverImage: 'https://m.media-amazon.com/images/M/MV5BMjc5NGFlMzMtZjkwZS00MzliLTg5NzktZDYzNGNhNjdjNzAzXkEyXkFqcGc@._V1_.jpg',
        synopsis: 'Alan Moore\'s groundbreaking deconstruction of the superhero genre. In an alternate 1985, costumed vigilantes are outlawed, but a murder investigation reveals a conspiracy.',
        creators: {
            writer: 'Alan Moore',
            artist: 'Dave Gibbons',
            colorist: 'John Higgins'
        },
        pages: 416,
        rating: 5.0
    },
    {
        id: '006',
        title: 'Saga #1',
        publisher: 'Image',
        character: 'Alana & Marko',
        genre: 'Sci-Fi',
        price: 9.99,
        releaseDate: '2024-01-25',
        coverImage: 'https://tse4.mm.bing.net/th/id/OIP.6BQAKrd4u-n38uFw3W4dagHaLJ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Two soldiers from opposite sides of a never-ending galactic war fall in love and risk everything to bring a new life into a dangerous universe.',
        creators: {
            writer: 'Brian K. Vaughan',
            artist: 'Fiona Staples',
            colorist: 'Fiona Staples'
        },
        pages: 54,
        rating: 4.9
    },
    {
        id: '007',
        title: 'Wonder Woman: Year One',
        publisher: 'DC',
        character: 'Wonder Woman',
        genre: 'Superhero',
        price: 12.99,
        releaseDate: '2024-02-15',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.T7y-yk74tOAwYf8ks48DRAHaLh?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Princess Diana of Themyscira leaves her paradise island home to become Wonder Woman in the world of men. A modern retelling of her origin story.',
        creators: {
            writer: 'Greg Rucka',
            artist: 'Nicola Scott',
            colorist: 'Romulo Fajardo Jr.'
        },
        pages: 168,
        rating: 4.8
    },
    {
        id: '008',
        title: 'The Incredible Hulk #181',
        publisher: 'Marvel',
        character: 'Wolverine',
        genre: 'Superhero',
        price: 49.99,
        releaseDate: '2024-02-20',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.HEGePMEKn2-bvcvcT9OcZAHaLJ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'The first appearance of Wolverine! The Hulk faces off against the mysterious Canuck with adamantium claws in this historic issue.',
        creators: {
            writer: 'Len Wein',
            artist: 'Herb Trimpe',
            colorist: 'Glynis Wein'
        },
        pages: 36,
        rating: 5.0
    },
    {
        id: '009',
        title: 'Invincible #1',
        publisher: 'Image',
        character: 'Invincible',
        genre: 'Superhero',
        price: 7.99,
        releaseDate: '2024-01-30',
        coverImage: 'https://tse1.mm.bing.net/th/id/OIP.geUhccx3b6Yb3kgY2mBlIwHaLY?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Mark Grayson is just a normal teenager, except his father is the most powerful superhero on the planet. When he develops powers of his own, his world turns upside down.',
        creators: {
            writer: 'Robert Kirkman',
            artist: 'Cory Walker',
            colorist: 'Bill Crabtree'
        },
        pages: 26,
        rating: 4.8
    },
    {
        id: '010',
        title: 'The Flash: Rebirth',
        publisher: 'DC',
        character: 'The Flash',
        genre: 'Superhero',
        price: 11.99,
        releaseDate: '2024-02-12',
        coverImage: 'https://uvn-brightspot.s3.amazonaws.com/assets/vixes/btg/comics.batanga.com/files/La-portada-del-dia-The-Flash-Rebirth-1.jpg',
        synopsis: 'Barry Allen has returned from the dead, but something is wrong with the Speed Force. The fastest man alive must race against time itself.',
        creators: {
            writer: 'Geoff Johns',
            artist: 'Ethan Van Sciver',
            colorist: 'Prentis Rollins'
        },
        pages: 168,
        rating: 4.7
    },
    {
        id: '011',
        title: 'Iron Man: Extremis',
        publisher: 'Marvel',
        character: 'Iron Man',
        genre: 'Superhero',
        price: 13.99,
        releaseDate: '2024-02-08',
        coverImage: 'https://tse2.mm.bing.net/th/id/OIP.IcfRf5Jb9ui0f9oJPU8FeQHaLK?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Tony Stark faces a terrorist with a deadly new technology that could change the face of warfare forever. Warren Ellis redefines Iron Man for the modern age.',
        creators: {
            writer: 'Warren Ellis',
            artist: 'Adi Granov',
            colorist: 'Adi Granov'
        },
        pages: 168,
        rating: 4.8
    },
    {
        id: '012',
        title: 'The Sandman: Preludes & Nocturnes',
        publisher: 'DC',
        character: 'Dream',
        genre: 'Fantasy',
        price: 19.99,
        releaseDate: '2024-02-18',
        coverImage: 'https://imgix-media.wbdndc.net/ingest/book/preview/e68e31f5-6cc7-40d0-aef2-84b85c67f19f/3ffb853b-47d5-4957-a6a5-270833c751bb/0.jpg?w=375&h=576&sharp=50&fit=fill&fill=blur&auto=format%2Ccompress&',
        synopsis: 'Neil Gaiman\'s masterpiece begins as Dream, the Lord of Dreams, is captured and must reclaim his tools of power. A blend of horror, mythology, and literature.',
        creators: {
            writer: 'Neil Gaiman',
            artist: 'Sam Kieth',
            colorist: 'Daniel Vozzo'
        },
        pages: 240,
        rating: 5.0
    },
    {
        id: '013',
        title: 'Deadpool: The Circle Chase',
        publisher: 'Marvel',
        character: 'Deadpool',
        genre: 'Comedy',
        price: 15.99,
        releaseDate: '2024-02-14',
        coverImage: 'https://comicvine.gamespot.com/a/uploads/scale_medium/11155/111551850/8293891-deadpoolepiccollectionthecirclechase.jpg',
        synopsis: 'The Merc with a Mouth gets into his usual shenanigans when an artifact worth millions puts him in the crosshairs of every mercenary and villain on the planet.',
        creators: {
            writer: 'Fabian Nicieza',
            artist: 'Joe Madureira',
            colorist: 'Kevin Tinsley'
        },
        pages: 112,
        rating: 4.6
    },
    {
        id: '014',
        title: 'Y: The Last Man #1',
        publisher: 'Vertigo',
        character: 'Yorick Brown',
        genre: 'Sci-Fi',
        price: 9.99,
        releaseDate: '2024-02-22',
        coverImage: 'https://m.media-amazon.com/images/I/71lBTGxPOOL._AC_UF894,1000_QL80_.jpg',
        synopsis: 'All the men on Earth suddenly die—except for Yorick Brown and his pet monkey. The last man on Earth must navigate a world of women to find answers.',
        creators: {
            writer: 'Brian K. Vaughan',
            artist: 'Pia Guerra',
            colorist: 'Pamela Rambo'
        },
        pages: 28,
        rating: 4.9
    },
    {
        id: '015',
        title: 'Daredevil: Born Again',
        publisher: 'Marvel',
        character: 'Daredevil',
        genre: 'Superhero',
        price: 17.99,
        releaseDate: '2024-02-25',
        coverImage: 'https://tse2.mm.bing.net/th/id/OIP.6yAZI-xA0iclYJrHnuv9gAHaLH?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Frank Miller\'s definitive Daredevil story. The Kingpin systematically destroys Matt Murdock\'s life, leaving him with nothing—except his will to fight back.',
        creators: {
            writer: 'Frank Miller',
            artist: 'David Mazzucchelli',
            colorist: 'Christie Scheele'
        },
        pages: 232,
        rating: 5.0
    },
    {
        id: '016',
        title: 'Green Lantern: Rebirth',
        publisher: 'DC',
        character: 'Green Lantern',
        genre: 'Superhero',
        price: 14.99,
        releaseDate: '2024-02-28',
        coverImage: 'https://static1.srcdn.com/wordpress/wp-content/uploads/2024/07/green-lantern-rebirth-deluxe-edition-dc-comic-cover-art.jpg',
        synopsis: 'Hal Jordan returns from the dead to reclaim his place as the greatest Green Lantern. Geoff Johns reinvigorates the emerald warrior.',
        creators: {
            writer: 'Geoff Johns',
            artist: 'Ethan Van Sciver',
            colorist: 'Moose Baumann'
        },
        pages: 192,
        rating: 4.8
    },
    {
        id: '017',
        title: 'Hellboy: Seed of Destruction',
        publisher: 'Dark Horse',
        character: 'Hellboy',
        genre: 'Horror',
        price: 19.99,
        releaseDate: '2024-03-01',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.i7cPq3P_ydIvGgLRiUOhmAHaLZ?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'The origin of Hellboy begins when a demon is summoned to Earth as a baby and raised by the B.P.R.D. to fight supernatural threats.',
        creators: {
            writer: 'Mike Mignola',
            artist: 'Mike Mignola',
            colorist: 'Dave Stewart'
        },
        pages: 152,
        rating: 4.9
    },
    {
        id: '018',
        title: 'The Ultimates #1',
        publisher: 'Marvel',
        character: 'Avengers',
        genre: 'Superhero',
        price: 12.99,
        releaseDate: '2024-03-05',
        coverImage: 'https://tse3.mm.bing.net/th/id/OIP.PLfGwU7YcBQOhYdMcT658wHaLT?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3',
        synopsis: 'Mark Millar reimagines the Avengers for the modern age. The Ultimates are Earth\'s mightiest heroes, but they\'re also deeply flawed individuals.',
        creators: {
            writer: 'Mark Millar',
            artist: 'Bryan Hitch',
            colorist: 'Paul Mounts'
        },
        pages: 40,
        rating: 4.7
    }
];

function getComicById(id) {
    return comicsData.find(comic => comic.id === id);
}

function getUniquePublishers() {
    return [...new Set(comicsData.map(comic => comic.publisher))];
}

function getUniqueCharacters() {
    return [...new Set(comicsData.map(comic => comic.character))];
}

function getUniqueGenres() {
    return [...new Set(comicsData.map(comic => comic.genre))];
}
