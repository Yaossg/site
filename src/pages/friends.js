import React from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';


import styles from './friends.module.css';

const FriendList = [
    {
        "avatar": "https://avatars.githubusercontent.com/u/8004211",
        "link": "https://blog.ustc-zzzz.net/",
        "name": "ustc-zzzz"
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=2734825077&s=640",
        "link": "https://switefaster.github.io/",
        "name": "Sebrarin"
    },
    {
        "avatar": "https://czz.ink/img/avatar.jpg",
        "link": "https://czz.ink/",
        "name": "Czz"
    },
    {
        "avatar": "https://45gfg9.net/static/img/avatar.png",
        "link": "https://45gfg9.net/",
        "name": "45gfg9"
    },
    {
        "avatar": "https://gravatar.com/avatar/f7404c122d1e3782cdfccc4d44235e64?size=256",
        "link": "https://blog.zapic.moe/",
        "name": "Zapic"
    },
    {
        "avatar": "https://assets.doodlehuang.com/myface.png",
        "link": "https://doodlehuang.com/",
        "name": "Doodle\u200bHuang",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/25865657?v=4",
        "link": "https://hikarilan.life/",
        "name": "Hikari\u200bLan"
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=754503921&s=640",
        "link": "https://izzel.io/",
        "name": "IzzelAliz"
    },
    {
        "avatar": "https://kasuha.com/avatar.webp",
        "link": "https://kasuha.com/",
        "name": "Kasuha",
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/78269445?v=4",
        "link": "https://mrcai.dev/",
        "name": "mrcai\u200bdev"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/61999173",
        "link": "https://blog.hareta.ren",
        "name": "syrinka"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/64351788",
        "link": "https://fullstack-sake.github.io/",
        "name": "fullstack-sake"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/49082837?v=4",
        "link": "https://blog.zbwer.work/",
        "name": "zbwer"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/108183563",
        "link": "https://zzzremake.github.io/",
        "name": "Zzz\u200bRemake"
    },
    {
        "avatar": "https://blog.wspdwzh.space/img/IMG_8952.JPG",
        "link": "https://blog.wspdwzh.space/",
        "name": "Peter\u200bTan"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/57258888?v=4",
        "link": "https://ignotusjee.github.io/",
        "name": "Ignotus\u200bJee"
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=799138673&s=640",
        "link": "https://deepunk.icu/",
        "name": "DeePunk"
    },
    {
        "avatar": "http://www.sh1no.icu/avr.png",
        "link": "https://www.sh1no.icu/",
        "name": "Shino\u200bLeah"
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=2921349622&s=640",
        "link": "https://timlzh.com/",
        "name": "Timlzh"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/101344459?v=4",
        "link": "https://songyu318.github.io/",
        "name": "SoCoco"
    },
    {
        "avatar": "https://cdn.jsdelivr.net/gh/EricZhang1412/PicGoStorage@master/img/url-JtiDxcHwQYlm1GTf.webp",
        "link": "https://www.ericzhuestc.site/",
        "name": "Eric\u200bZhang"
    },
    {
        "avatar": "https://edwardssss.github.io/user/show_myself.png",
        "link": "https://edwardssss.github.io/",
        "name": "Edwardssss"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/108604218?v=4",
        "link": "https://touhouxingchen.fun/",
        "name": "X. C. C. Y."
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/25076044?v=4",
        "link": "https://blog.twlmgatito.com/",
        "name": "Twilight\u200bLemon"
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/64004730?v=4",
        "link": "https://github.com/caozhanhao",
        "name": "cao\u200bzhanhao",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/99107042?v=4",
        "link": "https://github.com/maaaxinfinity",
        "name": "Limitee",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/106670529?v=4",
        "link": "",
        "name": "V. V. F.",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/36410093",
        "link": "",
        "name": "XuKaFy",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/88037744?v=4",
        "link": "https://4ever-xxxl.github.io/",
        "name": "xlykle",
        "no_back_edge": true
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=463135821&s=640",
        "link": "https://codeforces.com/profile/lotato",
        "name": "lotato",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/69978374?v=4",
        "link": "https://risingentropy.top/",
        "name": "Rising\u200bEntropy",
        "no_back_edge": true
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=2083953860&s=640",
        "link": "https://blog.csdn.net/weixin_44111457",
        "name": "lsr",
        "no_back_edge": true
    },
    {
        "avatar": "http://q1.qlogo.cn/g?b=qq&nk=3568921382&s=640",
        "link": "https://www.cnblogs.com/IrisHyaline",
        "name": "Iris\u200bHyaline",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/102424651?v=4",
        "link": "https://je3ter.github.io/",
        "name": "Je3ter",
        "no_back_edge": true
    },
    {
        "avatar": "https://malossov.github.io/uploads/avator.png",
        "link": "https://malossov.github.io/",
        "name": "Malossov",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/61049305?v=4",
        "link": "https://blog.foxsuzuran.top/",
        "name": "Fox\u200bSuzuran",
        "no_back_edge": true
    },
    {
        "avatar": "https://avatars.githubusercontent.com/u/66125498?v=4",
        "link": "https://kreap-0.github.io/",
        "name": "Kreap",
        "no_back_edge": true
    },
    {
        "avatar": "https://q.qlogo.cn/g?b=qq&nk=2802159741&s=640",
        "link": "https://wleukocytec.github.io/",
        "name": "Leukocyte",
        "no_back_edge": true
    },
    {
        "avatar": "https://img2024.cnblogs.com/blog/3374738/202608/3374738-20260812022658832-2116184840.png",
        "link": "https://www.cnblogs.com/aurora5090",
        "name": "Akashi"
    },
    {
        "avatar": "https://oyasumiayumu.github.io/assets/avatar.png",
        "link": "https://oyasumiayumu.github.io",
        "name": "A. M. M.",
        "no_back_edge": true
    },
    {
        "avatar": "https://chongfe.github.io/assets/avatar.jpg",
        "link": "https://chongfe.github.io/",
        "name": "Rick5",
    },
    {
        "avatar": "https://gravatar.com/avatar/953884ca91aa5db87f622a291524f7c913a263d64919787f77321d8a5600e680?size=256",
        "link": "https://ltm.ink/",
        "name": "ltm"
    },
    {
        "avatar": "https://weavatar.com/avatar/75c55a45cadac8669a1c5e4943cda5ce?s=192&d=identicon",
        "link": "https://blog.stapxs.cn/",
        "name": "Stapxs",
        "no_back_edge": true
    }
]

function FriendCard({avatar, link, name, no_back_edge}) {
    return (
        <div className={clsx('col col--4', styles.cell)}>
            <div className={link ? styles.card : styles.card_shadow}>
                <a href={link ? link : undefined} target="_blank">
                    <div className={styles["friend-ship"]}>
                        <img
                            referrerPolicy={avatar?.startsWith("https://img2024.cnblogs.com/") ? "no-referrer" : undefined}
                            src={avatar ? avatar : "./img/no-avatar.svg"}
                            height="100" width="100"
                        />
                        <div>
                            <h1>{name}</h1>
                        </div>
                    </div>
                </a>
                {no_back_edge === undefined && <div className={styles['back-badge']}>🔄</div>}
            </div>
        </div>
      );
}

function AllFriends() {
    return (
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {FriendList.sort(() => Math.random() - 0.5).map((props, idx) => (
                <FriendCard key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
      );
}


export default function Friends() {
    const {siteConfig} = useDocusaurusContext();
    return (
      <Layout
        title="Yaossg's Friends">
        <AllFriends />
      </Layout>
    );
  }
  