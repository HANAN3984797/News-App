import React from 'react';
import PropTypes from 'prop-types';

const NewsItems = (props) => {
  const { title, description, imageUrl, newsUrl } = props;

  return (
    <div className="my-3">
      <div className="card shadow-sm h-100">
        <img src={imageUrl || "https://fdn.gsmarena.com/imgroot/news/21/08/xiaomi-smart-home-india-annoucnements/-476x249w4/gsmarena_00.jpg"} className="card-img-top" alt="..." style={{ height: '200px', objectFit: 'cover' }} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text flex-grow-1">{description}</p>
          <a rel="noreferrer" href={newsUrl} target="_blank" className="btn btn-sm btn-primary mt-auto">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

NewsItems.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  imageUrl: PropTypes.string,
  newsUrl: PropTypes.string
};

export default NewsItems;