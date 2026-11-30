import styles from './TeacherPage.module.css'
import { requests } from '../../api/fakeRequests';
import { useState } from 'react';
import TeacherPanelList from './TeacherPanelList/TeacherPanelList';
import TeacherDetailsPanel from './TeacherDetailsPanel/TeacherDetailsPanel';

const TeacherPage = () => {

    const [selected, setSelected] = useState()


    const request = requests.find(t => t.id === selected) ?? requests.at(0)


    return (
        <div className={styles.wrapper}>
            <div className={styles.panel}>
                {
                    requests.map(r => (
                        <TeacherPanelList key={r.id} request={r} onSelect={() => setSelected(r.id)} isActive={r.id === request.id} />
                    ))
                }
            </div>
            <div className={styles.panel}>
                <TeacherDetailsPanel request={request} />
            </div>
        </div>
    )
}

export default TeacherPage