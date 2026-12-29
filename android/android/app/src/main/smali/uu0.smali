.class public final Luu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lbk0;

.field public b:Z

.field public final c:Lvb0;


# direct methods
.method public constructor <init>(Lbk0;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Luu0;->b:Z

    .line 6
    .line 7
    new-instance v0, Lvb0;

    .line 8
    .line 9
    invoke-direct {v0}, Lvb0;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Luu0;->c:Lvb0;

    .line 13
    .line 14
    iput-object p1, p0, Luu0;->a:Lbk0;

    .line 15
    .line 16
    return-void
.end method
