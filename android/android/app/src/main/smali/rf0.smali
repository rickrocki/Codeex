.class public final Lrf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final a:Lgw1;

.field public final b:Lcl1;

.field public final c:Lpe;

.field public final d:Lgw1;

.field public final e:Llf0;

.field public final f:Llf0;

.field public final g:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Lgw1;Lvc1;)V
    .locals 4

    .line 1
    iget-object v0, p2, Lvc1;->m:Lcl1;

    .line 2
    .line 3
    iget-object v1, p2, Lvc1;->g:Lpe;

    .line 4
    .line 5
    iget-object v2, p2, Lvc1;->h:Lgw1;

    .line 6
    .line 7
    iget-object v3, p2, Lvc1;->j:Llf0;

    .line 8
    .line 9
    iget-object p2, p2, Lvc1;->s:Llf0;

    .line 10
    .line 11
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object p1, p0, Lrf0;->a:Lgw1;

    .line 30
    .line 31
    iput-object v0, p0, Lrf0;->b:Lcl1;

    .line 32
    .line 33
    iput-object v1, p0, Lrf0;->c:Lpe;

    .line 34
    .line 35
    iput-object v2, p0, Lrf0;->d:Lgw1;

    .line 36
    .line 37
    iput-object v3, p0, Lrf0;->e:Llf0;

    .line 38
    .line 39
    iput-object p2, p0, Lrf0;->f:Llf0;

    .line 40
    .line 41
    new-instance p1, Lof0;

    .line 42
    .line 43
    const/4 p2, 0x0

    .line 44
    invoke-direct {p1, p0, p2}, Lof0;-><init>(Lrf0;B)V

    .line 45
    .line 46
    .line 47
    sget-object p2, Llk1;->W:Llk1;

    .line 48
    .line 49
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 50
    .line 51
    .line 52
    move-result-object p1

    .line 53
    iput-object p1, p0, Lrf0;->g:Lkotlin/Lazy;

    .line 54
    .line 55
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lrf0;->g:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lqf0;

    .line 8
    .line 9
    return-object p0
.end method
