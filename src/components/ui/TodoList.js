import React from 'react';
import Info from './Info';
import Header from './Header';
import Footer from './Footer';
import FilteredList from './FilteredList';
import {applyFilter, search, FILTER_ACTIVE} from '../../services/filter';

export default function TodoList(props) {
    // 1. Get the new 'theme' prop from the data object
    const {list, filter, mode, query, theme} = props.data;
    const {addNew, changeFilter, changeStatus, changeMode, setSearchQuery, toggleTheme} = props.actions;
    const activeItemCount = applyFilter(list, FILTER_ACTIVE).length;
    const items = search(applyFilter(list, filter), query);

    const sortedItems = [...items].sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        const aDate = new Date(a.dueDate);
        const bDate = new Date(b.dueDate);
        const now = new Date();
        if (aDate < now && bDate >= now) return -1;
        if (bDate < now && aDate >= now) return 1;
        return aDate - bDate;
    });

    // 2. Add a dynamic class to the main container
    const containerClass = `container ${theme === 'dark' ? 'dark-mode' : ''}`;

    return (
        <div className={containerClass}>
            <div className="row">
                <div className="todolist">
                    <Header {...{addNew, mode, query, setSearchQuery}}/>
                    <FilteredList {...{items: sortedItems, changeStatus}}/>
                    {/* 3. Pass theme and toggleTheme to the Footer */}
                    <Footer {...{activeItemCount, filter, changeFilter, mode, changeMode, theme, toggleTheme}}/>
                    <Info {...{mode}}/>
                </div>
            </div>
        </div>
    );
}