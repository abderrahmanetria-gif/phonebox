'use strict';
// PhoneBox interface translations for the weather page: the wind & UV widget, the 5-day forecast and the Weather
// template. See docs/DEVELOPMENT.md for the locale checks.
// Loads after locale-zz-night.js and uses its deep merge (check-release.py parses the literal below).
window.PhoneBoxLocaleData = Object.assign(pbNightMerge(window.PhoneBoxLocaleData || {}, {
  "tr": {
    "panel": {
      "Wind & UV": "Rüzgâr ve UV",
      "Gusts": "Ani rüzgâr",
      "Low": "Düşük",
      "Moderate": "Orta",
      "High": "Yüksek",
      "Very high": "Çok yüksek",
      "Extreme": "Aşırı",
      "5-day forecast": "5 günlük tahmin"
    },
    "catalog": {
      "Wind & UV": "Rüzgâr ve UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Rüzgâr hızı, ani rüzgâr ve yönü ile şu anki UV indeksi.",
      "Next 5 days": "Sonraki 5 gün",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Anlık hava, 5 günlük ve saatlik tahmin, rüzgâr, UV, güneş ve hava kalitesi."
    }
  },
  "de": {
    "panel": {
      "Wind & UV": "Wind & UV",
      "Gusts": "Böen",
      "Low": "Niedrig",
      "Moderate": "Mäßig",
      "High": "Hoch",
      "Very high": "Sehr hoch",
      "Extreme": "Extrem",
      "5-day forecast": "5-Tage-Vorhersage"
    },
    "catalog": {
      "Wind & UV": "Wind & UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Windgeschwindigkeit, Böen und Richtung, dazu der aktuelle UV-Index.",
      "Next 5 days": "Nächste 5 Tage",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Aktuelles Wetter, 5-Tage- und Stundenvorhersage, Wind, UV, Sonne und Luftqualität."
    }
  },
  "fr": {
    "panel": {
      "Wind & UV": "Vent et UV",
      "Gusts": "Rafales",
      "Low": "Faible",
      "Moderate": "Modéré",
      "High": "Élevé",
      "Very high": "Très élevé",
      "Extreme": "Extrême",
      "5-day forecast": "Prévisions à 5 jours"
    },
    "catalog": {
      "Wind & UV": "Vent et UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Vitesse, rafales et direction du vent, avec l’indice UV actuel.",
      "Next 5 days": "5 prochains jours",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Météo actuelle, prévisions à 5 jours et heure par heure, vent, UV, soleil et qualité de l’air."
    }
  },
  "es": {
    "panel": {
      "Wind & UV": "Viento y UV",
      "Gusts": "Ráfagas",
      "Low": "Bajo",
      "Moderate": "Moderado",
      "High": "Alto",
      "Very high": "Muy alto",
      "Extreme": "Extremo",
      "5-day forecast": "Previsión a 5 días"
    },
    "catalog": {
      "Wind & UV": "Viento y UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Velocidad, ráfagas y dirección del viento, con el índice UV actual.",
      "Next 5 days": "Próximos 5 días",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Tiempo actual, previsión a 5 días y por horas, viento, UV, sol y calidad del aire."
    }
  },
  "it": {
    "panel": {
      "Wind & UV": "Vento e UV",
      "Gusts": "Raffiche",
      "Low": "Basso",
      "Moderate": "Moderato",
      "High": "Alto",
      "Very high": "Molto alto",
      "Extreme": "Estremo",
      "5-day forecast": "Previsioni a 5 giorni"
    },
    "catalog": {
      "Wind & UV": "Vento e UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Velocità, raffiche e direzione del vento, con l’indice UV attuale.",
      "Next 5 days": "Prossimi 5 giorni",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Meteo attuale, previsioni a 5 giorni e orarie, vento, UV, sole e qualità dell’aria."
    }
  },
  "pt": {
    "panel": {
      "Wind & UV": "Vento e UV",
      "Gusts": "Rajadas",
      "Low": "Baixo",
      "Moderate": "Moderado",
      "High": "Elevado",
      "Very high": "Muito elevado",
      "Extreme": "Extremo",
      "5-day forecast": "Previsão a 5 dias"
    },
    "catalog": {
      "Wind & UV": "Vento e UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Velocidade, rajadas e direção do vento, com o índice UV atual.",
      "Next 5 days": "Próximos 5 dias",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Tempo atual, previsão a 5 dias e por hora, vento, UV, sol e qualidade do ar."
    }
  },
  "pt-BR": {
    "panel": {
      "Wind & UV": "Vento e UV",
      "Gusts": "Rajadas",
      "Low": "Baixo",
      "Moderate": "Moderado",
      "High": "Alto",
      "Very high": "Muito alto",
      "Extreme": "Extremo",
      "5-day forecast": "Previsão de 5 dias"
    },
    "catalog": {
      "Wind & UV": "Vento e UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Velocidade, rajadas e direção do vento, com o índice UV atual.",
      "Next 5 days": "Próximos 5 dias",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Clima atual, previsão de 5 dias e por hora, vento, UV, sol e qualidade do ar."
    }
  },
  "ro": {
    "panel": {
      "Wind & UV": "Vânt și UV",
      "Gusts": "Rafale",
      "Low": "Scăzut",
      "Moderate": "Moderat",
      "High": "Ridicat",
      "Very high": "Foarte ridicat",
      "Extreme": "Extrem",
      "5-day forecast": "Prognoză pe 5 zile"
    },
    "catalog": {
      "Wind & UV": "Vânt și UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Viteza, rafalele și direcția vântului, cu indicele UV actual.",
      "Next 5 days": "Următoarele 5 zile",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Vremea actuală, prognoză pe 5 zile și pe ore, vânt, UV, soare și calitatea aerului."
    }
  },
  "nl": {
    "panel": {
      "Wind & UV": "Wind & uv",
      "Gusts": "Windstoten",
      "Low": "Laag",
      "Moderate": "Matig",
      "High": "Hoog",
      "Very high": "Zeer hoog",
      "Extreme": "Extreem",
      "5-day forecast": "5-daagse verwachting"
    },
    "catalog": {
      "Wind & UV": "Wind & uv",
      "Wind speed, gusts and direction, with the UV index right now.": "Windsnelheid, windstoten en richting, met de huidige uv-index.",
      "Next 5 days": "Komende 5 dagen",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Huidig weer, 5-daagse en uurverwachting, wind, uv, zon en luchtkwaliteit."
    }
  },
  "pl": {
    "panel": {
      "Wind & UV": "Wiatr i UV",
      "Gusts": "Porywy",
      "Low": "Niski",
      "Moderate": "Umiarkowany",
      "High": "Wysoki",
      "Very high": "Bardzo wysoki",
      "Extreme": "Ekstremalny",
      "5-day forecast": "Prognoza na 5 dni"
    },
    "catalog": {
      "Wind & UV": "Wiatr i UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Prędkość, porywy i kierunek wiatru oraz bieżący indeks UV.",
      "Next 5 days": "Następne 5 dni",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Bieżąca pogoda, prognoza na 5 dni i godzinowa, wiatr, UV, słońce i jakość powietrza."
    }
  },
  "ru": {
    "panel": {
      "Wind & UV": "Ветер и УФ",
      "Gusts": "Порывы",
      "Low": "Низкий",
      "Moderate": "Умеренный",
      "High": "Высокий",
      "Very high": "Очень высокий",
      "Extreme": "Экстремальный",
      "5-day forecast": "Прогноз на 5 дней"
    },
    "catalog": {
      "Wind & UV": "Ветер и УФ",
      "Wind speed, gusts and direction, with the UV index right now.": "Скорость, порывы и направление ветра, а также текущий УФ-индекс.",
      "Next 5 days": "Следующие 5 дней",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Текущая погода, прогноз на 5 дней и по часам, ветер, УФ, солнце и качество воздуха."
    }
  },
  "el": {
    "panel": {
      "Wind & UV": "Άνεμος και UV",
      "Gusts": "Ριπές",
      "Low": "Χαμηλός",
      "Moderate": "Μέτριος",
      "High": "Υψηλός",
      "Very high": "Πολύ υψηλός",
      "Extreme": "Ακραίος",
      "5-day forecast": "Πρόγνωση 5 ημερών"
    },
    "catalog": {
      "Wind & UV": "Άνεμος και UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Ταχύτητα, ριπές και κατεύθυνση του ανέμου, με τον τρέχοντα δείκτη UV.",
      "Next 5 days": "Επόμενες 5 ημέρες",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Τρέχων καιρός, πρόγνωση 5 ημερών και ανά ώρα, άνεμος, UV, ήλιος και ποιότητα αέρα."
    }
  },
  "vi": {
    "panel": {
      "Wind & UV": "Gió và tia UV",
      "Gusts": "Gió giật",
      "Low": "Thấp",
      "Moderate": "Trung bình",
      "High": "Cao",
      "Very high": "Rất cao",
      "Extreme": "Cực cao",
      "5-day forecast": "Dự báo 5 ngày"
    },
    "catalog": {
      "Wind & UV": "Gió và tia UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Tốc độ, gió giật và hướng gió, cùng chỉ số UV hiện tại.",
      "Next 5 days": "5 ngày tới",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Thời tiết hiện tại, dự báo 5 ngày và theo giờ, gió, tia UV, mặt trời và chất lượng không khí."
    }
  },
  "zh": {
    "panel": {
      "Wind & UV": "风与紫外线",
      "Gusts": "阵风",
      "Low": "低",
      "Moderate": "中等",
      "High": "高",
      "Very high": "很高",
      "Extreme": "极高",
      "5-day forecast": "5 天预报"
    },
    "catalog": {
      "Wind & UV": "风与紫外线",
      "Wind speed, gusts and direction, with the UV index right now.": "风速、阵风和风向，以及当前紫外线指数。",
      "Next 5 days": "未来 5 天",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "当前天气、5 天及逐小时预报、风、紫外线、日出日落和空气质量。"
    }
  },
  "ja": {
    "panel": {
      "Wind & UV": "風と UV",
      "Gusts": "突風",
      "Low": "弱い",
      "Moderate": "中程度",
      "High": "強い",
      "Very high": "非常に強い",
      "Extreme": "極端に強い",
      "5-day forecast": "5 日間の予報"
    },
    "catalog": {
      "Wind & UV": "風と UV",
      "Wind speed, gusts and direction, with the UV index right now.": "風速、突風、風向と現在の UV 指数。",
      "Next 5 days": "今後 5 日間",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "現在の天気、5 日間と 1 時間ごとの予報、風、UV、日の出入り、大気質。"
    }
  },
  "ko": {
    "panel": {
      "Wind & UV": "바람 및 자외선",
      "Gusts": "돌풍",
      "Low": "낮음",
      "Moderate": "보통",
      "High": "높음",
      "Very high": "매우 높음",
      "Extreme": "위험",
      "5-day forecast": "5일 예보"
    },
    "catalog": {
      "Wind & UV": "바람 및 자외선",
      "Wind speed, gusts and direction, with the UV index right now.": "풍속, 돌풍, 풍향과 현재 자외선 지수.",
      "Next 5 days": "향후 5일",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "현재 날씨, 5일 및 시간별 예보, 바람, 자외선, 해와 대기질."
    }
  },
  "id": {
    "panel": {
      "Wind & UV": "Angin & UV",
      "Gusts": "Embusan",
      "Low": "Rendah",
      "Moderate": "Sedang",
      "High": "Tinggi",
      "Very high": "Sangat tinggi",
      "Extreme": "Ekstrem",
      "5-day forecast": "Prakiraan 5 hari"
    },
    "catalog": {
      "Wind & UV": "Angin & UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Kecepatan, embusan, dan arah angin, dengan indeks UV saat ini.",
      "Next 5 days": "5 hari ke depan",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Cuaca saat ini, prakiraan 5 hari dan per jam, angin, UV, matahari, dan kualitas udara."
    }
  },
  "th": {
    "panel": {
      "Wind & UV": "ลมและรังสียูวี",
      "Gusts": "ลมกระโชก",
      "Low": "ต่ำ",
      "Moderate": "ปานกลาง",
      "High": "สูง",
      "Very high": "สูงมาก",
      "Extreme": "รุนแรงมาก",
      "5-day forecast": "พยากรณ์ 5 วัน"
    },
    "catalog": {
      "Wind & UV": "ลมและรังสียูวี",
      "Wind speed, gusts and direction, with the UV index right now.": "ความเร็ว ลมกระโชก และทิศทางลม พร้อมดัชนียูวีขณะนี้",
      "Next 5 days": "5 วันข้างหน้า",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "สภาพอากาศตอนนี้ พยากรณ์ 5 วันและรายชั่วโมง ลม ยูวี ดวงอาทิตย์ และคุณภาพอากาศ"
    }
  },
  "uk": {
    "panel": {
      "Wind & UV": "Вітер і УФ",
      "Gusts": "Пориви",
      "Low": "Низький",
      "Moderate": "Помірний",
      "High": "Високий",
      "Very high": "Дуже високий",
      "Extreme": "Екстремальний",
      "5-day forecast": "Прогноз на 5 днів"
    },
    "catalog": {
      "Wind & UV": "Вітер і УФ",
      "Wind speed, gusts and direction, with the UV index right now.": "Швидкість, пориви й напрямок вітру, а також поточний УФ-індекс.",
      "Next 5 days": "Наступні 5 днів",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Поточна погода, прогноз на 5 днів і погодинний, вітер, УФ, сонце та якість повітря."
    }
  },
  "hi": {
    "panel": {
      "Wind & UV": "हवा और यूवी",
      "Gusts": "झोंके",
      "Low": "कम",
      "Moderate": "मध्यम",
      "High": "उच्च",
      "Very high": "बहुत उच्च",
      "Extreme": "अत्यधिक",
      "5-day forecast": "5 दिन का पूर्वानुमान"
    },
    "catalog": {
      "Wind & UV": "हवा और यूवी",
      "Wind speed, gusts and direction, with the UV index right now.": "हवा की गति, झोंके और दिशा, साथ में अभी का यूवी सूचकांक।",
      "Next 5 days": "अगले 5 दिन",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "अभी का मौसम, 5 दिन और घंटेवार पूर्वानुमान, हवा, यूवी, सूरज और वायु गुणवत्ता।"
    }
  },
  "cs": {
    "panel": {
      "Wind & UV": "Vítr a UV",
      "Gusts": "Nárazy",
      "Low": "Nízký",
      "Moderate": "Střední",
      "High": "Vysoký",
      "Very high": "Velmi vysoký",
      "Extreme": "Extrémní",
      "5-day forecast": "Předpověď na 5 dní"
    },
    "catalog": {
      "Wind & UV": "Vítr a UV",
      "Wind speed, gusts and direction, with the UV index right now.": "Rychlost, nárazy a směr větru s aktuálním UV indexem.",
      "Next 5 days": "Příštích 5 dní",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "Aktuální počasí, předpověď na 5 dní a po hodinách, vítr, UV, slunce a kvalita ovzduší."
    }
  },
  "ar": {
    "panel": {
      "Wind & UV": "الرياح والأشعة فوق البنفسجية",
      "Gusts": "هبّات",
      "Low": "منخفض",
      "Moderate": "معتدل",
      "High": "مرتفع",
      "Very high": "مرتفع جدًا",
      "Extreme": "شديد",
      "5-day forecast": "توقعات 5 أيام"
    },
    "catalog": {
      "Wind & UV": "الرياح والأشعة فوق البنفسجية",
      "Wind speed, gusts and direction, with the UV index right now.": "سرعة الرياح وهبّاتها واتجاهها، مع مؤشر الأشعة فوق البنفسجية الآن.",
      "Next 5 days": "الأيام الخمسة القادمة",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "الطقس الحالي، توقعات 5 أيام وكل ساعة، الرياح، الأشعة فوق البنفسجية، الشمس وجودة الهواء."
    }
  },
  "zh-Hant": {
    "panel": {
      "Wind & UV": "風與紫外線",
      "Gusts": "陣風",
      "Low": "低",
      "Moderate": "中等",
      "High": "高",
      "Very high": "很高",
      "Extreme": "極高",
      "5-day forecast": "5 天預報"
    },
    "catalog": {
      "Wind & UV": "風與紫外線",
      "Wind speed, gusts and direction, with the UV index right now.": "風速、陣風和風向，以及目前的紫外線指數。",
      "Next 5 days": "未來 5 天",
      "Current conditions, 5-day and hourly forecast, wind, UV, sun and air quality.": "目前天氣、5 天及逐小時預報、風、紫外線、日出日落和空氣品質。"
    }
  }
}));
