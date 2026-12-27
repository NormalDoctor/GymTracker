# USDA FoodData Central, from inside the Python package pyfooda. Usage: python3 -I data/usda.py "beef raw" finds foods by name.
import csv,io,os,sys,re,zipfile
F=os.path.dirname(os.path.abspath(__file__))+'/sources/usda-fdc/pyfooda-0.6.0-py3-none-any.whl'
def load():
    return [r for r in csv.DictReader(io.TextIOWrapper(zipfile.ZipFile(F).open('pyfooda/data/fooddata.csv'),encoding='utf-8',newline='')) if r['data_type'] in ('sr_legacy_food','survey_fndds_food','foundation_food')]
if __name__=='__main__':
    rows=load(); 
    for q in sys.argv[1:]:
        ws=q.lower().split(); print('##',q)
        for r in rows:
            n=r['foodName'].lower()
            if all(w in n for w in ws): print('  ',r['data_type'][:4],r['foodName'],'|',r['portion_unit_name'],r['portion_gram_weight'],'|',r['number_of_nutrients'],'|',r['Energy'],'P',r['Protein'],'C',r['Carbohydrate'],'F',r['Total fat'])
