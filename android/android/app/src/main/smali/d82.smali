.class public final Ld82;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final b:Lc82;

.field public static final c:Ld82;


# instance fields
.field public final a:Lfu1;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lc82;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    invoke-direct {v0, v1, v2, v2}, Lc82;-><init>(ZLjava/util/HashSet;Ljava/util/HashSet;)V

    .line 6
    .line 7
    .line 8
    sput-object v0, Ld82;->b:Lc82;

    .line 9
    .line 10
    new-instance v0, Ld82;

    .line 11
    .line 12
    invoke-direct {v0}, Ld82;-><init>()V

    .line 13
    .line 14
    .line 15
    sput-object v0, Ld82;->c:Ld82;

    .line 16
    .line 17
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lfu1;

    .line 5
    .line 6
    sget-object v1, Ld82;->b:Lc82;

    .line 7
    .line 8
    invoke-direct {v0, v1}, Lfu1;-><init>(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Ld82;->a:Lfu1;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final a(Lif0;Lz50;)V
    .locals 2

    .line 1
    new-instance v0, Lpu;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p2, v1}, Lpu;-><init>(Ljava/lang/Object;B)V

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Ld82;->a:Lfu1;

    .line 8
    .line 9
    invoke-virtual {p0, p1, v0}, Lfu1;->f(Ljava/util/concurrent/Executor;Lhx1;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method
