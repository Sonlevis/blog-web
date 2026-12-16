function Card({ as: Tag = "div", className = "", ...props }) {
  return (
    <Tag
      className={`mb-5 rounded-2xl border border-white/70 bg-white/70 p-6 shadow-lg shadow-indigo-500/5 
            backdrop-blur transition duration-200 ${className}`}
      {...props}
    ></Tag>
  );
}
export default Card;
