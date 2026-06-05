import React from "react";
import { musicGroup } from "../data/groups";

export default function GroupCard({ group }) {
    return (
        <div className="card shadow-sm gap-3">
            <div className="card-header bg-dark text-white">
                <h3 className="mb-0">О группе</h3>
            </div>
            <div className="card-body">
                <div className="d-flex flex-column gap-3">
                    <h2 className="text-center mb-0">{group.name}</h2>
                    <p className="text-muted text-center">{group.description}</p>

                    <div className="d-flex flex-wrap justify-content-center gap-2">
                        <span className="badge bg-primary">{group.origin}</span>
                        <span className="badge bg-success">Основана: {group.yearFounded}</span>
                        <span className="badge bg-info text-dark">{group.genre}</span>
                    </div>
                </div>
            </div>
            <div className="card-header bg-secondary text-white mt-3">
                <h3 className="mb-0">Участники группы</h3>
            </div>
            <div className="card-body">
                <div className="row g-4">
                    {group.members && group.members.map((member) => (
                        <div className="col-md-6 col-lg-3" key={member.id}>
                            <div className="card h-100 bg-light">
                                <div className="card-body">
                                    <h5 className="card-title">{member.name}</h5>
                                    <h6 className="card-subtitle mb-2 text-primary">{member.role}</h6>
                                    <p className="card-text small">{member.bio}</p>
                                    <small className="text-muted">Дата рождения: {member.birthDate}</small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="card-header bg-secondary text-white mt-3">
                <h3 className="mb-0">Дискография</h3>
            </div>
            <div className="card-body">
                <div className="row g-4">
                    {group.albums && group.albums.map((album) => (
                        <div className="col-md-6 col-lg-4" key={album.id}>
                            <div className="card h-100 bg-light">
                                <div className="card-body">
                                    <h5 className="card-title">{album.title}</h5>
                                    <div className="mb-2">
                                        <span className="badge bg-info me-1">{album.year}</span>
                                        <span className="badge bg-secondary">{album.tracks} треков</span>
                                    </div>
                                    <p className="card-text small">{album.description}</p>
                                    {album.hits && album.hits.length > 0 && (
                                        <div className="mt-2">
                                            <strong className="small">Хиты:</strong>
                                            <ul className="list-unstyled mt-1">
                                                {album.hits.map((hit, idx) => (
                                                    <li key={idx} className="small">🎵 {hit}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>



    );
}