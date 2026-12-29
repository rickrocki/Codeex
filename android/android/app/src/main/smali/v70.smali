.class public final Lv70;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lqm;

.field public final b:Lx10;

.field public c:I

.field public d:Z


# direct methods
.method public constructor <init>(Lqm;Lx10;Lak3;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lv70;->a:Lqm;

    .line 5
    .line 6
    invoke-virtual {p2}, Lx10;->e()Lx10;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lv70;->b:Lx10;

    .line 14
    .line 15
    const/4 p1, 0x0

    .line 16
    iput p1, p0, Lv70;->c:I

    .line 17
    .line 18
    iput-boolean p1, p0, Lv70;->d:Z

    .line 19
    .line 20
    return-void
.end method
