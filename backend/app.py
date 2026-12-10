
from flask import Flask, request, jsonify

app = Flask(__name__)

data_list = []

@app.route('/submit', methods=['POST'])
def submit():
    data = dict(request.form)
    data_list.append(data)

    return jsonify({
        "success": True,
        "message": "Data submitted successfully"
    })

@app.route('/view')
def view():
    return jsonify({
        'data': data_list
    })

if __name__ == "__main__":
    app.run(debug=True, port=8000,host='0.0.0.0')

