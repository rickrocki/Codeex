.class public final Lyp0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final c:Ljava/lang/Object;

.field public static d:Lfn;

.field public static e:Lyp0;


# instance fields
.field public final a:Lxp0;

.field public final b:Lmj3;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/lang/Object;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lyp0;->c:Ljava/lang/Object;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lxp0;Lru;)V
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
    iput-object p1, p0, Lyp0;->a:Lxp0;

    .line 8
    .line 9
    new-instance p1, Lmj3;

    .line 10
    .line 11
    invoke-direct {p1, p2}, Lmj3;-><init>(Lru;)V

    .line 12
    .line 13
    .line 14
    iput-object p1, p0, Lyp0;->b:Lmj3;

    .line 15
    .line 16
    return-void
.end method
