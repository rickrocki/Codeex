.class public final Lfc0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final f:Ljava/util/logging/Logger;


# instance fields
.field public final a:Lag3;

.field public final b:Ljava/util/concurrent/Executor;

.field public final c:Lfs1;

.field public final d:Lah2;

.field public final e:Lah2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    const-class v0, Lqz2;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Ljava/util/logging/Logger;->getLogger(Ljava/lang/String;)Ljava/util/logging/Logger;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    sput-object v0, Lfc0;->f:Ljava/util/logging/Logger;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Ljava/util/concurrent/Executor;Lfs1;Lag3;Lah2;Lah2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lfc0;->b:Ljava/util/concurrent/Executor;

    .line 5
    .line 6
    iput-object p2, p0, Lfc0;->c:Lfs1;

    .line 7
    .line 8
    iput-object p3, p0, Lfc0;->a:Lag3;

    .line 9
    .line 10
    iput-object p4, p0, Lfc0;->d:Lah2;

    .line 11
    .line 12
    iput-object p5, p0, Lfc0;->e:Lah2;

    .line 13
    .line 14
    return-void
.end method
