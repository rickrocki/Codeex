.class public Lcom/google/android/datatransport/cct/CctBackendFactory;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public create(Ly70;)Lnz2;
    .locals 2

    .line 1
    new-instance p0, Lpz;

    .line 2
    .line 3
    move-object v0, p1

    .line 4
    check-cast v0, Lde;

    .line 5
    .line 6
    iget-object v0, v0, Lde;->a:Landroid/content/Context;

    .line 7
    .line 8
    check-cast p1, Lde;

    .line 9
    .line 10
    iget-object v1, p1, Lde;->b:Lp10;

    .line 11
    .line 12
    iget-object p1, p1, Lde;->c:Lp10;

    .line 13
    .line 14
    invoke-direct {p0, v0, v1, p1}, Lpz;-><init>(Landroid/content/Context;Lp10;Lp10;)V

    .line 15
    .line 16
    .line 17
    return-object p0
.end method
