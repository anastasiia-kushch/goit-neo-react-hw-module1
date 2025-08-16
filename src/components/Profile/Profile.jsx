import css from './Profile.module.css';

export default function Profile({name, tag, location, image, stats: {followers, views, likes}}) {
  return (
    <div className={css.container}>
        <div className={css.mainInfo}>
            <img
            src={image}
            alt="User avatar"
            width={120}
            className={css.avatar}
            />
            <p className={css.name}>{name}</p>
            <p className={css.grayText}>@{tag}</p>
            <p className={css.grayText}>{location}</p>
        </div>

        <ul className={css.statsList}>
            <li className={css.statsItem}>
                <span>Followers</span>
                <span>{followers}</span>
            </li>
            <li className={css.statsItem}>
                <span>Views</span>
                <span>{views}</span>
            </li>
            <li className={css.statsItem}>
                <span>Likes</span>
                <span>{likes}</span>
            </li>
        </ul>
    </div>
  );
}
