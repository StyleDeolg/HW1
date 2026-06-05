import { recipe } from "../data/recipe";
import React from "react";
import RecipeCard from "../components/RecipeCard";

export default function Task3() {
    return (
        <div className="App">
            <div className="bg-primary text-white py-4 mb-5">
                <div className="container text-center">
                    <h1 className="display-5"> Кулинарный рецепт</h1>
                </div>
            </div>

            <div className="container pb-5">
                <div className="row justify-content-center">
                    <div className="col-10">
                        <RecipeCard recipe={recipe} />
                    </div>
                </div>
            </div>
        </div>
    );
}