.class public final Ly33;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Ln60;

.field public final b:Lzj2;

.field public final c:Ljava/lang/ThreadLocal;

.field public final d:Lx33;

.field public final e:Ln60;


# direct methods
.method public constructor <init>(Ln60;Ljava/util/concurrent/Executor;Li70;)V
    .locals 1

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Ly33;->a:Ln60;

    .line 8
    .line 9
    new-instance p3, Landroid/os/Handler;

    .line 10
    .line 11
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    invoke-direct {p3, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 16
    .line 17
    .line 18
    new-instance p3, Lzj2;

    .line 19
    .line 20
    invoke-direct {p3, p2}, Lzj2;-><init>(Ljava/util/concurrent/Executor;)V

    .line 21
    .line 22
    .line 23
    iput-object p3, p0, Ly33;->b:Lzj2;

    .line 24
    .line 25
    new-instance p2, Ljava/lang/ThreadLocal;

    .line 26
    .line 27
    invoke-direct {p2}, Ljava/lang/ThreadLocal;-><init>()V

    .line 28
    .line 29
    .line 30
    iput-object p2, p0, Ly33;->c:Ljava/lang/ThreadLocal;

    .line 31
    .line 32
    new-instance p2, Lx33;

    .line 33
    .line 34
    invoke-direct {p2, p0}, Lx33;-><init>(Ly33;)V

    .line 35
    .line 36
    .line 37
    iput-object p2, p0, Ly33;->d:Lx33;

    .line 38
    .line 39
    invoke-static {p2}, Ll04;->b(Ljava/util/concurrent/Executor;)Li70;

    .line 40
    .line 41
    .line 42
    move-result-object p2

    .line 43
    iget-object p1, p1, Ln60;->W:Lg70;

    .line 44
    .line 45
    invoke-static {}, Lby3;->a()Lir2;

    .line 46
    .line 47
    .line 48
    move-result-object p3

    .line 49
    invoke-interface {p1, p3}, Lg70;->E(Lg70;)Lg70;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    invoke-interface {p1, p2}, Lg70;->E(Lg70;)Lg70;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    invoke-static {p1}, Lyy3;->a(Lg70;)Ln60;

    .line 58
    .line 59
    .line 60
    move-result-object p1

    .line 61
    iput-object p1, p0, Ly33;->e:Ln60;

    .line 62
    .line 63
    return-void
.end method
