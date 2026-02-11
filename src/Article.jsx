const Article = ({ id, title, category, description, link }) => {
  return (
    <article key={id} className="hero">
      <img src={blog} alt={title} />
      <div className="content">
        <p>{title}</p>
        <h3>{category}</h3>
        <p>{description}</p>
        <a href="#">{link}</a>
      </div>
    </article>
  );
};

export default Article;
