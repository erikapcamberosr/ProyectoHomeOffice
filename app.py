import os
from flask import Flask, jsonify, render_template   
from flask_cors import CORS

app = Flask(__name__)
#CORS(app)                       

#@app.route('/api/bienvenida', methods=['GET'])
@app.route('/')
def home():
    return render_template('index.html')
    #return jsonify({
    #    "code": 200,
    #   "message": "¡Hola, mundo! Bienvenido desde Flask"
    #})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False) 
u