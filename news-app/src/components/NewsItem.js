import React, { Component } from 'react'

export class NewsItem extends Component {
  render() {
    let {title,description,imageurl,newsurl}= this.props;
    return (
      <div className="my-3">
        <div className="card" style={{width : "18rem"}}>
        <img src={!imageurl?"https://www.investopedia.com/thmb/dQzwSSbeyaN_slv1add2ef1ioVA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-21923467711-6c5355898f274f03a37a18c8d600063d.jpg":imageurl} className="card-img-top" alt="..."/>
        <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <a rel="noreferrer" href={newsurl} target="_blank" className="btn btn-small btn-dark">Read more</a>
        </div>
</div>
      </div>
    )
  }
}

export default NewsItem
