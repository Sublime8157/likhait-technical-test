require 'rails_helper'

RSpec.describe "Api::Categories", type: :request do
  let!(:category1) { Category.create!(name: "Food", active: true) }
  let!(:category2) { Category.create!(name: "Transport", active: false) }

  describe "GET /api/categories" do
    it "returns all categories" do
      get "/api/categories"

      expect(response).to have_http_status(:success)

      json = JSON.parse(response.body)
      expect(json.length).to eq(2)
    end

    it "returns categories in descending order by created_at" do
      get "/api/categories"

      json = JSON.parse(response.body)
      expect(json.first["id"]).to eq(category2.id)
      expect(json.last["id"]).to eq(category1.id)
    end

    it "returns category attributes" do
      get "/api/categories"

      json = JSON.parse(response.body)
      expect(json.first).to include("id", "name", "active", "created_at", "updated_at")
    end
  end

  describe "POST /api/categories" do
    context "with valid parameters" do
      let(:valid_params) do
        {
          category: {
            name: "Utilities",
            active: true
          }
        }
      end

      it "creates a new category" do
        expect {
          post "/api/categories", params: valid_params, as: :json
        }.to change(Category, :count).by(1)

        expect(response).to have_http_status(:created)

        json = JSON.parse(response.body)
        expect(json["name"]).to eq("Utilities")
        expect(json["active"]).to eq(true)
      end
    end

    context "with invalid parameters" do
      it "does not create category with empty name" do
        invalid_params = {
          category: {
            name: "",
            active: true
          }
        }

        expect {
          post "/api/categories", params: invalid_params, as: :json
        }.not_to change(Category, :count)

        expect(response).to have_http_status(:unprocessable_entity)

        json = JSON.parse(response.body)
        expect(json["error"]).to include("Name can't be blank")
      end

      it "does not create category with duplicate name" do
        invalid_params = {
          category: {
            name: "Food",
            active: true
          }
        }

        expect {
          post "/api/categories", params: invalid_params, as: :json
        }.not_to change(Category, :count)

        expect(response).to have_http_status(:unprocessable_entity)

        json = JSON.parse(response.body)
        expect(json["error"]).to include("Name has already been taken")
      end
    end
  end
end
