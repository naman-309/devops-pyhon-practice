from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return "well come to the  home"



@app.route('/second')
def second():
    return "well come to the  home"



if __name__ =='__main__':

  app.run(debug=True)