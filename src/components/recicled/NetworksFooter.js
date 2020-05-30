import React from 'react';
import '../css/structure.css';

function NetworksFooter() {
  return (
      <div className='icon-left-bar visible-lg visible-md hidden-sm hidden-xs' style={{fontSize:'14px'}}>
          <a href='https://www.facebook.com' target='_blank' rel='noopener noreferrer' className='snetwork'><i className='fa fa-facebook'></i></a> 
          <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' className='snetwork'><i className='fa fa-twitter'></i></a> 
          <a href='https://www.instagram.com' target='_blank' rel='noopener noreferrer' className='snetwork'><i className='fa fa-instagram'></i></a> 
          <a href='https://www.google.com' target='_blank' rel='noopener noreferrer' className='snetwork'><i className='fa fa-google'></i></a>
      </div>
  );
}

export default NetworksFooter;