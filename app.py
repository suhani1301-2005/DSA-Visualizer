from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/data-structures')
def data_structures():
    return render_template('data-structures.html')

@app.route('/linked-list')
def linked_list():
    return render_template('linked-list.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)
