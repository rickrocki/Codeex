.class public final Lvu;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lot;

.field public final b:Lup2;

.field public final c:Lxt2;


# direct methods
.method public constructor <init>(Lot;Lup2;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lvu;->a:Lot;

    .line 8
    .line 9
    iput-object p2, p0, Lvu;->b:Lup2;

    .line 10
    .line 11
    new-instance p1, Lia;

    .line 12
    .line 13
    const/4 p2, 0x5

    .line 14
    invoke-direct {p1, p0, p2}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    new-instance p2, Lxt2;

    .line 18
    .line 19
    invoke-direct {p2, p1}, Lxt2;-><init>(Lsy0;)V

    .line 20
    .line 21
    .line 22
    iput-object p2, p0, Lvu;->c:Lxt2;

    .line 23
    .line 24
    return-void
.end method


# virtual methods
.method public final a()Lf82;
    .locals 0

    .line 1
    iget-object p0, p0, Lvu;->c:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lf82;

    .line 8
    .line 9
    return-object p0
.end method
