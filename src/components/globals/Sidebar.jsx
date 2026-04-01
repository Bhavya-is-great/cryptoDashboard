import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import avatar from '../../assets/global/avatar.jpg';
import { useMainActions, useMainStore } from '../../context/MainContext';
import styles from '../../css/globals/Sidebar.module.css';

const getSectionForPath = (pathname) => {
  if (pathname === '/' || pathname === '/dashboard-ecommerce' || pathname === '/dashboard-crypto') {
    return 'dashboards';
  }

  if (pathname.startsWith('/auth')) {
    return 'auth';
  }

  return '';
};

const pageEntries = [
  { icon: 'ri-user-line', label: 'Profile' },
  { icon: 'ri-window-line', label: 'Invoice' },
  { icon: 'ri-list-check-3-line', label: 'Tasks', badge: 'Pro' },
  { icon: 'ri-calendar-line', label: 'Calendar', badge: 'Pro' },
  { icon: 'ri-group-line', label: 'Auth', expandable: true },
];

const componentEntries = [
  { icon: 'ri-inbox-archive-line', label: 'UI Elements', expandable: true },
  { icon: 'ri-cup-line', label: 'Icons', badge: '1.500+' },
  { icon: 'ri-checkbox-circle-line', label: 'Forms', expandable: true },
  { icon: 'ri-align-justify', label: 'Tables' },
];

const pluginEntries = [
  { icon: 'ri-checkbox-multiple-line', label: 'Form Plugins', expandable: true },
  { icon: 'ri-align-justify', label: 'DataTables', expandable: true },
  { icon: 'ri-bar-chart-line', label: 'Charts', expandable: true },
  { icon: 'ri-notification-4-line', label: 'Notifications', badge: 'Pro' },
  { icon: 'ri-map-2-line', label: 'Maps', expandable: true },
  { icon: 'ri-corner-down-right-line', label: 'Multi Level', expandable: true },
];

const menuGroups = [
  {
    id: 'dashboards',
    icon: 'ri-layout-grid-line',
    label: 'Dashboards',
    children: [
      { label: 'Analytics', to: '/' },
      { label: 'E-Commerce', to: '/dashboard-ecommerce', badge: 'Pro' },
      { label: 'Crypto', to: '/dashboard-crypto', badge: 'Pro' },
    ],
  },
];

const renderSimpleItem = (item, itemClassName, labelClassName, arrowClassName) => (
  <button key={item.label} type="button" className={itemClassName}>
    <span className={labelClassName}>
      <i className={item.icon} aria-hidden="true"></i>
      <span>{item.label}</span>
    </span>
    {item.badge ? <span className={item.badge === '1.500+' ? styles.lightBadge : styles.proBadge}>{item.badge}</span> : null}
    {item.expandable ? <i className={`ri-arrow-down-s-line ${arrowClassName}`} aria-hidden="true"></i> : null}
  </button>
);

const Sidebar = () => {
  const { pathname } = useLocation();
  const isSidebarOpen = useMainStore((state) => state.isSidebarOpen);
  const isDesktop = useMainStore((state) => state.isDesktop);
  const { closeSidebar } = useMainActions();
  const [openSection, setOpenSection] = useState(getSectionForPath(pathname));

  useEffect(() => {
    setOpenSection(getSectionForPath(pathname));
    if (!isDesktop) {
      closeSidebar();
    }
  }, [pathname, isDesktop, closeSidebar]);

  const isDashboardExpanded = openSection === 'dashboards';

  const handleSectionToggle = (sectionId) => {
    setOpenSection((current) => (current === sectionId ? '' : sectionId));
  };

  const handleRouteItemClick = () => {
    if (!isDesktop) {
      closeSidebar();
    }
  };

  return (
    <>
      <div className={`${styles.overlay} ${isSidebarOpen ? styles.overlayVisible : ''}`} />

      <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandText}>AdminKit</span>
          <span className={styles.brandBadge}>PRO</span>
        </div>

        <div className={styles.profile}>
          <img src={avatar} alt="Charles Hall" className={styles.avatar} />
          <div className={styles.profileDetails}>
            <button type="button" className={styles.profileButton}>
              Charles Hall <i className="ri-arrow-down-s-line" aria-hidden="true"></i>
            </button>
            <p className={styles.role}>Designer</p>
          </div>
        </div>

        <div className={styles.scrollArea}>
          <div className={styles.sectionLabel}>Pages</div>

          <div className={styles.menuList}>
            {menuGroups.map((group) => (
              <div key={group.id} className={styles.group}>
                <button
                  type="button"
                  className={`${styles.groupButton} ${isDashboardExpanded ? styles.groupButtonOpen : ''}`}
                  onClick={() => handleSectionToggle(group.id)}
                >
                  <span className={styles.groupButtonLeft}>
                    <i className={group.icon} aria-hidden="true"></i>
                    <span>{group.label}</span>
                  </span>
                  <i
                    className={`ri-arrow-down-s-line ${styles.groupArrow} ${isDashboardExpanded ? styles.groupArrowOpen : ''}`}
                    aria-hidden="true"
                  ></i>
                </button>

                <div className={`${styles.submenuWrap} ${isDashboardExpanded ? styles.submenuWrapOpen : ''}`}>
                  <div className={styles.submenu}>
                    {group.children.map((item) => {
                      const content = (
                        <>
                          <span className={styles.submenuLeft}>
                            <i className="ri-arrow-right-line" aria-hidden="true"></i>
                            <span>{item.label}</span>
                          </span>
                          {item.badge ? <span className={styles.proBadge}>{item.badge}</span> : null}
                        </>
                      );

                      if (item.to) {
                        return (
                          <NavLink
                            key={item.label}
                            to={item.to}
                            end
                            className={({ isActive }) => `${styles.submenuItem} ${isActive ? styles.submenuActive : ''}`}
                            onClick={handleRouteItemClick}
                          >
                            {content}
                          </NavLink>
                        );
                      }

                      return (
                        <button key={item.label} type="button" className={styles.submenuItem}>
                          {content}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}

            {pageEntries.map((item) => renderSimpleItem(item, styles.singleItem, styles.groupButtonLeft, styles.itemArrow))}
          </div>

          <div className={styles.sectionLabel}>Components</div>
          <div className={styles.menuList}>
            {componentEntries.map((item) => renderSimpleItem(item, styles.singleItem, styles.groupButtonLeft, styles.itemArrow))}
          </div>

          <div className={styles.sectionLabel}>Plugins & Addons</div>
          <div className={styles.menuList}>
            {pluginEntries.map((item) => renderSimpleItem(item, styles.singleItem, styles.groupButtonLeft, styles.itemArrow))}
          </div>

          <div className={styles.downloadCard}>
            <h4>Weekly Sales Report</h4>
            <p>Your weekly sales report is ready for download!</p>
            <button type="button" className={styles.downloadButton}>
              Download
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
