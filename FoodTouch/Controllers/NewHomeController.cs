using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace FoodTouch.Controllers
{
    public class NewHomeController : Controller
    {
        // GET: NewHomeController
        public ActionResult Index()
        {
            return View();
        }

        // GET: NewHomeController/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: NewHomeController/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: NewHomeController/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Create(IFormCollection collection)
        {
            try
            {
                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }

        // GET: NewHomeController/Edit/5
        public ActionResult Edit(int id)
        {
            return View();
        }

        // POST: NewHomeController/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Edit(int id, IFormCollection collection)
        {
            try
            {
                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }

        // GET: NewHomeController/Delete/5
        public ActionResult Delete(int id)
        {
            return View();
        }

        // POST: NewHomeController/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Delete(int id, IFormCollection collection)
        {
            try
            {
                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }
    }
}
