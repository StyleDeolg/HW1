import React from 'react';

export default function RecipeCard({ recipe }) {
    return (
        <div className="card shadow-sm border-0">
            <div className="bg-primary text-white text-center py-5">
                <h1>{recipe.title}</h1>
                <p>{recipe.subtitle}</p>
            </div>

            <div className="card-body">
                <div className="row text-center mb-4 g-3">
                    <div className="col-6">
                        <div className="bg-light rounded p-3">
                            <div className="fw-bold">{recipe.prepTime + recipe.cookTime} мин</div>
                            <small className="text-muted">Общее время</small>
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="bg-light rounded p-3">
                            <div className="fw-bold">{recipe.servings}</div>
                            <small className="text-muted">Порции</small>
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="bg-light rounded p-3">
                            <div className="fw-bold">{recipe.difficulty}</div>
                            <small className="text-muted">Сложность</small>
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="bg-light rounded p-3">
                            <div className="fw-bold">{recipe.nutrition?.calories || "—"}</div>
                            <small className="text-muted">Калории</small>
                        </div>
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="mb-3 pb-2 border-bottom"> Ингредиенты</h3>
                    <div className="row g-2">
                        {recipe.ingredients && recipe.ingredients.map((ingredient) => (
                            <div className="col-md-6" key={ingredient.id}>
                                <div className="d-flex justify-content-between bg-light rounded p-2">
                                    <span>{ingredient.name}</span>
                                    <span className="fw-bold text-primary">{ingredient.amount}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mb-4">
                    <h3 className="mb-3 pb-2 border-bottom"> Приготовление</h3>
                    <ol className="list-group list-group-numbered">
                        {recipe.instructions && recipe.instructions.map((instruction) => (
                            <li key={instruction.id} className="list-group-item border-0 bg-transparent ps-0">
                                {instruction.step}
                            </li>
                        ))}
                    </ol>
                </div>

                {recipe.tips && recipe.tips.length > 0 && (
                    <div className="mb-4">
                        <h3 className="mb-3 pb-2 border-bottom"> Советы</h3>
                        <div className="bg-warning bg-opacity-10 rounded p-3">
                            <ul className="mb-0">
                                {recipe.tips.map((tip, index) => (
                                    <li key={index} className="mb-2">{tip}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}

                {recipe.nutrition && (
                    <div className="mt-4 pt-3 border-top">
                        <div className="row text-center">
                            <div className="col-4">
                                <small className="text-muted">Белки</small>
                                <div className="fw-bold">{recipe.nutrition.protein}</div>
                            </div>
                            <div className="col-4">
                                <small className="text-muted">Жиры</small>
                                <div className="fw-bold">{recipe.nutrition.fat}</div>
                            </div>
                            <div className="col-4">
                                <small className="text-muted">Углеводы</small>
                                <div className="fw-bold">{recipe.nutrition.carbs}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}