'use strict';

const rootContainer = document.querySelector('#root');
const root = ReactDOM.createRoot(rootContainer);

// 1. Логотип
class Logo extends React.Component {
    render() {
        return React.createElement(
            'a',
            {
                className: 'navbar-brand',
                href: this.props.hrefUrl
            },
            this.props.hrefText,
            React.createElement('img', {
                src: this.props.src,
                alt: this.props.alt,
                width: this.props.width,
                height: this.props.height,
                title: this.props.title || this.props.hrefText,
                className: 'ms-2'
            })
        );
    }
}

// 2. Кнопка для мобільного меню
class NavbarToggler extends React.Component {
    render() {
        return React.createElement(
            'button',
            {
                className: 'navbar-toggler',
                type: 'button',
                'data-bs-toggle': 'collapse',
                'data-bs-target': '#' + this.props.targetId,
                'aria-controls': this.props.targetId,
                'aria-expanded': 'false',
                'aria-label': 'Toggle navigation'
            },
            React.createElement('span', { className: 'navbar-toggler-icon' })
        );
    }
}

// 3. Звичайний пункт меню
class NavItem extends React.Component {
    render() {
        let linkClass = 'nav-link';
        if (this.props.isActive) linkClass += ' active';
        if (this.props.isDisabled) linkClass += ' disabled';

        const linkProps = { className: linkClass };

        if (this.props.isActive) {
            linkProps['aria-current'] = 'page';
        }
        if (this.props.isDisabled) {
            linkProps['aria-disabled'] = 'true';
        } else {
            linkProps.href = this.props.href || '#';
        }

        return React.createElement(
            'li',
            { className: 'nav-item' },
            React.createElement('a', linkProps, this.props.text)
        );
    }
}

// 4. Випадаючий список (Dropdown)
class NavDropdown extends React.Component {
    render() {
        const menuItems = this.props.items.map((item, index) => {
            if (item.isDivider) {
                return React.createElement(
                    'li',
                    { key: index },
                    React.createElement('hr', { className: 'dropdown-divider' })
                );
            }
            return React.createElement(
                'li',
                { key: index },
                React.createElement(
                    'a',
                    { className: 'dropdown-item', href: item.href || '#' },
                    item.text
                )
            );
        });

        return React.createElement(
            'li',
            { className: 'nav-item dropdown' },
            React.createElement(
                'a',
                {
                    className: 'nav-link dropdown-toggle',
                    href: '#',
                    role: 'button',
                    'data-bs-toggle': 'dropdown',
                    'aria-expanded': 'false'
                },
                this.props.title
            ),
            React.createElement('ul', { className: 'dropdown-menu' }, menuItems)
        );
    }
}

// 5. Форма пошуку
class SearchForm extends React.Component {
    render() {
        return React.createElement(
            'form',
            { className: 'd-flex', role: 'search' },
            React.createElement('input', {
                className: 'form-control me-2',
                type: 'search',
                placeholder: this.props.placeholder || 'Search',
                'aria-label': 'Search'
            }),
            React.createElement(
                'button',
                { className: 'btn btn-outline-success', type: 'submit' },
                this.props.buttonText || 'Search'
            )
        );
    }
}

// 6. Головний компонент навігаційної панелі
class Navbar extends React.Component {
    render() {
        const navElements = this.props.navItems.map((item, index) => {
            if (item.type === 'dropdown') {
                return React.createElement(NavDropdown, {
                    key: index,
                    title: item.title,
                    items: item.items
                });
            }
            return React.createElement(NavItem, {
                key: index,
                text: item.text,
                href: item.href,
                isActive: item.isActive,
                isDisabled: item.isDisabled
            });
        });

        return React.createElement(
            'nav',
            { className: 'navbar navbar-expand-lg navbar-light bg-light bg-body-tertiary' },
            React.createElement(
                'div',
                { className: 'container-fluid' },
                React.createElement(Logo, this.props.logo),
                React.createElement(NavbarToggler, { targetId: this.props.collapseId }),
                React.createElement(
                    'div',
                    { className: 'collapse navbar-collapse', id: this.props.collapseId },
                    React.createElement(
                        'ul',
                        { className: 'navbar-nav me-auto mb-2 mb-lg-0' },
                        navElements
                    ),
                    React.createElement(SearchForm, this.props.search)
                )
            )
        );
    }
}

// Дані для рендеру
const navbarData = {
    collapseId: 'navbarSupportedContent',
    logo: {
        hrefUrl: '/',
        hrefText: 'Kovbasa INC',
        src: 'static/images/eagle.png',
        alt: 'Kovbasa INC',
        title: 'Kovbasa INC',
        width: '30',
        height: '24'
    },
    navItems: [
        { text: 'Home', href: '#', isActive: true },
        { text: 'Link', href: '#' },
        {
            type: 'dropdown',
            title: 'Dropdown',
            items: [
                { text: 'Action', href: '#' },
                { text: 'Another action', href: '#' },
                { isDivider: true },
                { text: 'Something else here', href: '#' }
            ]
        },
        { text: 'Disabled', isDisabled: true }
    ],
    search: {
        placeholder: 'Search',
        buttonText: 'Search'
    }
};

root.render(React.createElement(Navbar, navbarData));