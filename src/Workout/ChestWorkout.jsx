import React, { useEffect } from 'react';
import { posts } from '../data/Chestdata';

function ChestWorkout() {
   useEffect(() => {
      // Load Instagram Embed Script only once
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => {
        if (window.instgrm) {
          window.instgrm.Embeds.process();
        }
      };
      document.body.appendChild(script);
    }, []);
  
    // Re-process embeds after every render
    useEffect(() => {
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    });
  
    if (posts.length === 0) {
      return <div>Loading posts...</div>;
    }
  
    return (
      <div className='d-flex justify-content-center'>
        <div>
          {posts.map((post) => (
            <div className='my-3 border-bottom' key={post.id}>
              <div
                dangerouslySetInnerHTML={{
                  __html: `
                    <blockquote class="instagram-media"
                      data-instgrm-captioned
                      data-instgrm-permalink="${post.postUrl}"
                      style="
                        background:#FFF;
                        border:0;
                        border-radius:3px;
                        margin:1px;
                        max-width:540px;
                        min-width:326px;
                        padding:0;
                        width:99.375%;
                      ">
                    </blockquote>
                  `,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

export default ChestWorkout