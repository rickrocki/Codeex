.class public final synthetic Ldd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/util/function/UnaryOperator;


# instance fields
.field public final synthetic a:Lgd3;


# direct methods
.method public synthetic constructor <init>(Lgd3;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ldd3;->a:Lgd3;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final apply(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 6

    .line 1
    check-cast p1, Lgd3;

    .line 2
    .line 3
    iget-object p0, p0, Ldd3;->a:Lgd3;

    .line 4
    .line 5
    invoke-virtual {p0}, Lgd3;->b()F

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    const/high16 v1, 0x3f800000    # 1.0f

    .line 10
    .line 11
    cmpg-float v0, v0, v1

    .line 12
    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    invoke-virtual {p1}, Lgd3;->b()F

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    :goto_0
    move v4, p1

    .line 20
    goto :goto_1

    .line 21
    :cond_0
    invoke-virtual {p0}, Lgd3;->b()F

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    goto :goto_0

    .line 26
    :goto_1
    instance-of p1, p0, Lgd3;

    .line 27
    .line 28
    if-eqz p1, :cond_1

    .line 29
    .line 30
    move-object p1, p0

    .line 31
    goto :goto_2

    .line 32
    :cond_1
    const/4 p1, 0x0

    .line 33
    :goto_2
    if-eqz p1, :cond_2

    .line 34
    .line 35
    invoke-static {p1, v4}, Lgd3;->a(Lgd3;F)Lgd3;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    return-object p0

    .line 40
    :cond_2
    new-instance v0, Lgd3;

    .line 41
    .line 42
    invoke-virtual {p0}, Lgd3;->e()F

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    invoke-virtual {p0}, Lgd3;->d()F

    .line 47
    .line 48
    .line 49
    move-result v2

    .line 50
    invoke-virtual {p0}, Lgd3;->c()F

    .line 51
    .line 52
    .line 53
    move-result v3

    .line 54
    const/4 v5, 0x0

    .line 55
    invoke-direct/range {v0 .. v5}, Lgd3;-><init>(FFFFI)V

    .line 56
    .line 57
    .line 58
    return-object v0
.end method
