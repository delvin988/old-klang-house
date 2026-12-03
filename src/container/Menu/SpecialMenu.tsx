
import React from "react";
import { motion, useInView } from "framer-motion";

import { SubHeading, MenuItem } from "../../components";
import { images } from "../../constants";
import "./SpecialMenu.css";

const easeSmooth = [0.65, 0, 0.35, 1] as const;

const translations = {
  en: {
    subtitle: "Discover Our Flavors",
    title: "Signature Selections",
    signature: "Foods",
    beverages: "Drinks",
  },

  id: {
    subtitle: "Temukan Cita Rasa Kami",
    title: "Hidangan Pilihan",
    signature: "Makanan",
    beverages: "Minuman",
  },
};

const specialMenus = {
  food: [
    {
      id: 1,
      name: {
        en: "Singapore-Style Bak Kut Teh",
        id: "Bak Kut Teh Singapura",
      },
      description: {
        en: "A Signature Singaporean-Style Pork Ribs Soup Featuring Tender Pork Ribs Simmered For Hours In A Fragrant Herbal Broth. Paired With Crispy Pork Skin, Braised Pork Belly, Tofu, And Shiitake Mushrooms, Creating A Rich And Satisfying Dining Experience.",
        id: "Sup Iga Babi Khas Singapura Dengan Iga Babi Empuk Yang Dimasak Selama Berjam-Jam Dalam Kuah Herbal Yang Harum. Disajikan Bersama Kulit Babi Renyah, Perut Babi Yang Dimasak Perlahan, Tahu, Dan Jamur Shiitake, Menghasilkan Hidangan Yang Kaya Rasa Dan Memuaskan.",
      },
    },
    {
      id: 2,
      name: {
        en: "Malaysian-Style Bak Kut Teh",
        id: "Bak Kut Teh Malaysia",
      },
      description: {
        en: "Tender Pork Ribs Simmered In A Rich Malaysian-Style Herbal Broth, Served With Crispy Pork Skin, Pork Belly, Tofu, And Shiitake Mushrooms. A Flavorful And Comforting Bowl Perfect For Any Time Of The Day.",
        id: "Iga Babi Yang Empuk Dimasak Perlahan Dalam Kuah Herbal Khas Malaysia Yang Kaya Rasa, Disajikan Dengan Kulit Babi Renyah, Perut Babi, Tahu, Dan Jamur Shiitake. Hidangan Hangat Dan Penuh Cita Rasa Yang Cocok Dinikmati Kapan Saja.",
      },
    },
  ],

  beverages: [
    {
      id: 3,
      name: {
        en: "Mineral Water",
        id: "Air Mineral",
      },
      description: {
        en: "600ml Mineral Water",
        id: "Air Mineral 600ml",
      },
    },
  ],
};

type Props = {
  language: "en" | "id";
};

const SpecialMenu: React.FC<Props> = ({ language }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const t = translations[language];

  return (
    <div
      ref={ref}
      className="app__specialMenu app__bg flex__center section__padding"
      id="menu"
    >
      <motion.div
        className="app__specialMenu-title"
        initial={{ opacity: 0, y: -32 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: easeSmooth }}
      >
        <SubHeading title={t.subtitle} />
        <h1 className="headtext__cormorant">{t.title}</h1>
      </motion.div>

      <div className="app__specialMenu-menu">
        <motion.div
          className="app__specialMenu-menu_wine flex__center"
          initial={{ opacity: 0, x: -56 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth, delay: 0.1 }}
        >
          <p className="app__specialMenu-menu_heading">{t.signature}</p>
          <div className="app__specialMenu_menu_items">
            {specialMenus.food.map((menu) => (
              <MenuItem
                key={menu.id}
                title={menu.name[language]}
                price=""
                tags={menu.description[language]}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          className="app__specialMenu-menu_img"
          style={{ transformOrigin: "center bottom" }}
          initial={{ opacity: 0, y: "60%" }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1.15,
            ease: [0.22, 0.61, 0.36, 1],
            delay: 0.2,
          }}
        >
          <img src={images.menu} alt="menu__img" />
        </motion.div>

        <motion.div
          className="app__specialMenu-menu_cocktails flex__center"
          initial={{ opacity: 0, x: 56 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: easeSmooth, delay: 0.1 }}
        >
          <p className="app__specialMenu-menu_heading">{t.beverages}</p>
          <div className="app__specialMenu_menu_items">
            {specialMenus.beverages.map((menu) => (
              <MenuItem
                key={menu.id}
                title={menu.name[language]}
                price=""
                tags={menu.description[language]}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ marginTop: 15 }}
        initial={{ opacity: 0, y: 16 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: easeSmooth, delay: 0.4 }}
      >
        {/* <button type="button" className="custom__button">View More</button> */}
      </motion.div>
    </div>
  );
};

export default SpecialMenu;
