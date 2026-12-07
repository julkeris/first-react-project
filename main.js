'use strict';

const rootContainer = document.querySelector('#root');
const root = ReactDOM.createRoot(rootContainer);

const header = React.createElement('header', {},
    React.createElement('img', {
        src: 'static/images/eagle.png',
        alt: 'eagle',
        title: 'eagle',
        width: '100px',
    }),
    React.createElement('h1', { className: 'header' }, 'Ковбаса INC.')
);

root.render(header);