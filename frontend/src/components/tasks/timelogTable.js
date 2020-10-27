import React from 'react';

import Table from 'react-bulma-components';
// import Style from "../style/timelogtable.module.sass"


export default class TimeLogTable extends React.Component {
    render() {
		return (
			<>
                <Table>
                    <thead>
                        <tr>
                        <th><abbr title="Assignee"></abbr></th>
                        <th><abbr title="Time"></abbr></th>
                        </tr>
                    </thead>
                </Table>
            </>
		);
	}
}

// export default () => (
//     <>
//     <Table>
//         <thead>
//             <tr>
//             <th><abbr title="Assignee"></abbr></th>
//             <th><abbr title="Time"></abbr></th>
//             </tr>
//         </thead>
//     </Table>
// </>
// );