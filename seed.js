const mongoose = require("mongoose");
const Film = require("./models/Film");

const films = [
  {
    name: "Побег из Шоушенка",
    description:
      "История банкира Энди Дюфрейна, который был осужден за убийство своей жены и ее любовника. В тюрьме Шоушенк он находит надежду и дружбу.",
    rating: 9.3,
    year: 1994,
    genre: ["Драма"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/2fbb9b8d-4f86-45fb-b42c-8c7b0e7ac7a5/1920x",
    VideoUrl: "https://www.youtube.com/watch?v=ClFbM0PDChQ&utm_source=chatgpt.com",
    duration: "2ч 22м",
    director: "Фрэнк Дарабонт",
    episodes: 0,
  },
  {
    name: "Начало",
    description:
      "Доминик Кобб — талантливый вор, который крадет секреты из подсознания людей во время сна. Ему предлагают практически невозможную задачу — внедрить идею в сознание человека.",
    rating: 8.8,
    year: 2010,
    genre: ["Фантастика", "Триллер", "Боевик"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://upload.wikimedia.org/wikipedia/ru/b/bc/Poster_Inception_film_2010.jpg?utm_source=ru.wikipedia.org&utmcampaign=index&utm_content=thumbnail_unscaled",
    VideoUrl: "https://www.tiktok.com/t/ZSsW44fMA/?utm_source=chatgpt.com",
    duration: "2ч 28м",
    director: "Кристофер Нолан",
    episodes: 0,
  },
  {
    name: "Интерстеллар",
    description:
      "Группа исследователей отправляется через червоточину в космосе, чтобы найти новый дом для человечества.",
    rating: 8.7,
    year: 2014,
    genre: ["Фантастика", "Драма", "Приключения"],
    type: "Фильм",
    age: "12+",
    posterUrl: "https://avatars.mds.yandex.net/i?id=7ded75bbc69b10a8508bde9b425981dc_l-7662747-images-thumbs&n=13",
    VideoUrl: "https://vk.com/video-228650808_456239458?utm_source=chatgpt.com",
    duration: "2ч 49м",
    director: "Кристофер Нолан",
    episodes: 0,
  },
  {
    name: "Крёстный отец",
    description:
      "Криминальная сага о семье Корлеоне, которая управляет мафиозной империей. Майкл Корлеоне постепенно становится частью семейного бизнеса.",
    rating: 9.2,
    year: 1972,
    genre: ["Криминал", "Драма"],
    type: "Фильм",
    age: "18+",
    posterUrl: "https://avatars.mds.yandex.net/i?id=0c2eb4e3b41d2d2b325d7337b2cfb8df_l-5257898-images-thumbs&n=13",
    VideoUrl: "",
    duration: "2ч 55м",
    director: "Фрэнсис Форд Коппола",
    episodes: 0,
  },
  {
    name: "Тёмный рыцарь",
    description:
      "Бэтмен сталкивается с Джокером, который стремится погрузить Готэм в хаос и проверить моральные принципы жителей города.",
    rating: 9.0,
    year: 2008,
    genre: ["Боевик", "Криминал", "Драма"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/cda4903c-591f-443a-8eab-4c5ed6a16b2f/1920x",
    VideoUrl: "",
    duration: "2ч 32м",
    director: "Кристофер Нолан",
    episodes: 0,
  },
  {
    name: "Форрест Гамп",
    description:
      "Форрест Гамп — человек с низким IQ, который неожиданно становится участником многих исторических событий, оставаясь добрым и искренним.",
    rating: 8.8,
    year: 1994,
    genre: ["Драма", "Мелодрама"],
    type: "Фильм",
    age: "12+",
    posterUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1599028/3560b757-9b95-45ec-af8c-623972370f9d/1920x",
    VideoUrl: "",
    duration: "2ч 22м",
    director: "Роберт Земекис",
    episodes: 0,
  },
  {
    name: "Матрица",
    description:
      "Программист Томас Андерсон узнает, что привычный мир является симуляцией, созданной машинами, и начинает борьбу за свободу.",
    rating: 8.7,
    year: 1999,
    genre: ["Фантастика", "Боевик"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://avatars.mds.yandex.net/i?id=53c251fa2f455d970fbfa05519d27fed_l-4119069-images-thumbs&n=13",
    VideoUrl: "",
    duration: "2ч 16м",
    director: "Лана и Лилли Вачовски",
    episodes: 0,
  },
  {
    name: "Властелин колец: Братство кольца",
    description:
      "Фродо Бэггинс получает кольцо, которое необходимо уничтожить. Он отправляется в опасное путешествие вместе с братством.",
    rating: 8.9,
    year: 2001,
    genre: ["Фэнтези", "Приключения"],
    type: "Фильм",
    age: "12+",
    posterUrl: "https://avatars.mds.yandex.net/i?id=6dd6ed6bc648e126eedbaaf8ddf48fe2_l-9741114-images-thumbs&n=13",
    VideoUrl: "",
    duration: "2ч 58м",
    director: "Питер Джексон",
    episodes: 0,
  },
  {
    name: "Гладиатор",
    description:
      "Римский генерал Максимус становится гладиатором после предательства императора и стремится отомстить за свою семью.",
    rating: 8.5,
    year: 2000,
    genre: ["Боевик", "Драма", "История"],
    type: "Фильм",
    age: "18+",
    posterUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1629390/f9918a1e-f7bd-417e-98ad-5f6c4f121b43/1920x",
    VideoUrl: "",
    duration: "2ч 35м",
    director: "Ридли Скотт",
    episodes: 0,
  },
  {
    name: "Зелёная миля",
    description:
      "История надзирателя тюрьмы Пола Эджкомба, который встречает необычного заключенного Джона Коффи, обладающего загадочной силой.",
    rating: 9.1,
    year: 1999,
    genre: ["Драма", "Фэнтези"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://avatars.mds.yandex.net/i?id=0232f32ee2ee473ada44f0740f34bc92_sr-16303076-images-thumbs&n=13",
    VideoUrl: "",
    duration: "3ч 9м",
    director: "Фрэнк Дарабонт",
    episodes: 0,
  },
  {
    name: "Побег из Шараги",
    description: "Описание фильма.",
    rating: 8.0,
    year: 2024,
    genre: ["Драма"],
    type: "Фильм",
    age: "16+",
    posterUrl: "https://avatars.mds.yandex.net/get-kinopoisk-image/1900788/2fbb9b8d-4f86-45fb-b42c-8c7b0e7ac7a5/1920x",
    VideoUrl: "",
    duration: "1ч 30м",
    director: "",
    episodes: 0,
  },
];

async function seedFilms() {
  try {
    await mongoose.connect("mongodb://userdb:1011313kkA@ac-x6stksf-shard-00-00.2ks2svi.mongodb.net:27017,ac-x6stksf-shard-00-01.2ks2svi.mongodb.net:27017,ac-x6stksf-shard-00-02.2ks2svi.mongodb.net:27017/?ssl=true&replicaSet=atlas-9kzf6g-shard-0&authSource=admin");

    const operations = films.map((film) => ({
      updateOne: {
        filter: { name: film.name },
        update: { $set: film },
        upsert: true,
      },
    }));

    const result = await Film.bulkWrite(operations);

    console.log("Фильмы успешно добавлены или обновлены!");
    console.log("Добавлено:", result.upsertedCount);
    console.log("Обновлено:", result.modifiedCount);
  } catch (error) {
    console.error("Ошибка:", error);
  } finally {
    await mongoose.disconnect();
  }
}

seedFilms();