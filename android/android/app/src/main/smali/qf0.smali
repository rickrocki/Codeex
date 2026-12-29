.class public final Lqf0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lkotlin/Lazy;

.field public final b:Lkotlin/Lazy;

.field public final c:Lkotlin/Lazy;

.field public final d:Lkotlin/Lazy;

.field public final e:Lkotlin/Lazy;

.field public final f:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Lrf0;)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lof0;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-direct {v0, p1, v1}, Lof0;-><init>(Lrf0;B)V

    .line 8
    .line 9
    .line 10
    sget-object v2, Llk1;->W:Llk1;

    .line 11
    .line 12
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iput-object v0, p0, Lqf0;->a:Lkotlin/Lazy;

    .line 17
    .line 18
    new-instance v0, Lpf0;

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    invoke-direct {v0, p0, p1, v3}, Lpf0;-><init>(Lqf0;Lrf0;B)V

    .line 22
    .line 23
    .line 24
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    iput-object v0, p0, Lqf0;->b:Lkotlin/Lazy;

    .line 29
    .line 30
    new-instance v0, Lof0;

    .line 31
    .line 32
    const/4 v3, 0x2

    .line 33
    invoke-direct {v0, p1, v3}, Lof0;-><init>(Lrf0;B)V

    .line 34
    .line 35
    .line 36
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 37
    .line 38
    .line 39
    move-result-object v0

    .line 40
    iput-object v0, p0, Lqf0;->c:Lkotlin/Lazy;

    .line 41
    .line 42
    new-instance v0, Lpf0;

    .line 43
    .line 44
    invoke-direct {v0, p0, p1, v1}, Lpf0;-><init>(Lqf0;Lrf0;B)V

    .line 45
    .line 46
    .line 47
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    iput-object v0, p0, Lqf0;->d:Lkotlin/Lazy;

    .line 52
    .line 53
    new-instance v0, Lz3;

    .line 54
    .line 55
    invoke-direct {v0, p1, p0}, Lz3;-><init>(Lrf0;Lqf0;)V

    .line 56
    .line 57
    .line 58
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    iput-object v0, p0, Lqf0;->e:Lkotlin/Lazy;

    .line 63
    .line 64
    new-instance v0, Lpf0;

    .line 65
    .line 66
    invoke-direct {v0, p0, p1, v3}, Lpf0;-><init>(Lqf0;Lrf0;B)V

    .line 67
    .line 68
    .line 69
    invoke-static {v2, v0}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 70
    .line 71
    .line 72
    move-result-object p1

    .line 73
    iput-object p1, p0, Lqf0;->f:Lkotlin/Lazy;

    .line 74
    .line 75
    return-void
.end method


# virtual methods
.method public final a()Lbe1;
    .locals 0

    .line 1
    iget-object p0, p0, Lqf0;->f:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, Lbe1;

    .line 11
    .line 12
    return-object p0
.end method

.method public final b()Lrl;
    .locals 0

    .line 1
    iget-object p0, p0, Lqf0;->b:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrl;

    .line 8
    .line 9
    return-object p0
.end method

.method public final c()Lrl;
    .locals 0

    .line 1
    iget-object p0, p0, Lqf0;->d:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lrl;

    .line 8
    .line 9
    return-object p0
.end method
