.class public final Luc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Landroid/content/Context;

.field public b:Lry1;

.field public c:Ljava/util/HashSet;

.field public final d:Lsf0;

.field public final e:Liw1;


# direct methods
.method public constructor <init>(Landroid/content/Context;)V
    .locals 4

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lsf0;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 7
    .line 8
    .line 9
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 10
    .line 11
    new-instance v2, Lhb0;

    .line 12
    .line 13
    const/4 v3, 0x2

    .line 14
    invoke-direct {v2, v1, v3}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    iput-object v2, v0, Lsf0;->b:Ljava/lang/Object;

    .line 18
    .line 19
    new-instance v2, Lhb0;

    .line 20
    .line 21
    invoke-direct {v2, v1, v3}, Lhb0;-><init>(Ljava/lang/Object;B)V

    .line 22
    .line 23
    .line 24
    iput-object v2, v0, Lsf0;->c:Ljava/lang/Object;

    .line 25
    .line 26
    new-instance v1, Lfw1;

    .line 27
    .line 28
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 29
    .line 30
    .line 31
    iput-object v1, v0, Lsf0;->d:Ljava/lang/Object;

    .line 32
    .line 33
    iput-object v0, p0, Luc1;->d:Lsf0;

    .line 34
    .line 35
    new-instance v0, Liw1;

    .line 36
    .line 37
    const/16 v1, 0x11

    .line 38
    .line 39
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 40
    .line 41
    .line 42
    iput-object v0, p0, Luc1;->e:Liw1;

    .line 43
    .line 44
    iput-object p1, p0, Luc1;->a:Landroid/content/Context;

    .line 45
    .line 46
    return-void
.end method
