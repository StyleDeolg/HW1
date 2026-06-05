import React from 'react';
import GroupCard from '../../src/components/GroupCard';
import { musicGroup } from '../data/groups';

export default function Task2() {
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <GroupCard group={musicGroup} />
                </div>
            </div>
        </div>
    );
}