.class public final synthetic Lcom/dsh/mobile/n;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/dsh/mobile/TaskKeepAliveService;

.field public final synthetic X:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

.field public final synthetic Y:Ljava/util/LinkedHashMap;

.field public final synthetic Z:Ljava/util/ArrayList;

.field public final synthetic a0:Ljava/util/LinkedHashMap;

.field public final synthetic b0:Ljava/util/LinkedHashMap;

.field public final synthetic c0:Ljava/util/LinkedHashMap;

.field public final synthetic d0:Ljava/util/LinkedHashSet;

.field public final synthetic e0:Ljava/util/LinkedHashMap;

.field public final synthetic f0:Ljava/util/Set;

.field public final synthetic g0:Ljava/util/LinkedHashSet;

.field public final synthetic h0:Ljava/util/LinkedHashSet;

.field public final synthetic i0:Ljava/util/LinkedHashMap;

.field public final synthetic j0:Ljava/util/LinkedHashSet;


# direct methods
.method public synthetic constructor <init>(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/LinkedHashMap;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/Set;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/n;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 5
    .line 6
    iput-object p2, p0, Lcom/dsh/mobile/n;->X:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 7
    .line 8
    iput-object p3, p0, Lcom/dsh/mobile/n;->Y:Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    iput-object p4, p0, Lcom/dsh/mobile/n;->Z:Ljava/util/ArrayList;

    .line 11
    .line 12
    iput-object p5, p0, Lcom/dsh/mobile/n;->a0:Ljava/util/LinkedHashMap;

    .line 13
    .line 14
    iput-object p6, p0, Lcom/dsh/mobile/n;->b0:Ljava/util/LinkedHashMap;

    .line 15
    .line 16
    iput-object p7, p0, Lcom/dsh/mobile/n;->c0:Ljava/util/LinkedHashMap;

    .line 17
    .line 18
    iput-object p8, p0, Lcom/dsh/mobile/n;->d0:Ljava/util/LinkedHashSet;

    .line 19
    .line 20
    iput-object p9, p0, Lcom/dsh/mobile/n;->e0:Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    iput-object p10, p0, Lcom/dsh/mobile/n;->f0:Ljava/util/Set;

    .line 23
    .line 24
    iput-object p11, p0, Lcom/dsh/mobile/n;->g0:Ljava/util/LinkedHashSet;

    .line 25
    .line 26
    iput-object p12, p0, Lcom/dsh/mobile/n;->h0:Ljava/util/LinkedHashSet;

    .line 27
    .line 28
    iput-object p13, p0, Lcom/dsh/mobile/n;->i0:Ljava/util/LinkedHashMap;

    .line 29
    .line 30
    iput-object p14, p0, Lcom/dsh/mobile/n;->j0:Ljava/util/LinkedHashSet;

    .line 31
    .line 32
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 14

    .line 1
    iget-object v12, p0, Lcom/dsh/mobile/n;->i0:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    iget-object v13, p0, Lcom/dsh/mobile/n;->j0:Ljava/util/LinkedHashSet;

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/n;->W:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 6
    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/n;->X:Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;

    .line 8
    .line 9
    iget-object v2, p0, Lcom/dsh/mobile/n;->Y:Ljava/util/LinkedHashMap;

    .line 10
    .line 11
    iget-object v3, p0, Lcom/dsh/mobile/n;->Z:Ljava/util/ArrayList;

    .line 12
    .line 13
    iget-object v4, p0, Lcom/dsh/mobile/n;->a0:Ljava/util/LinkedHashMap;

    .line 14
    .line 15
    iget-object v5, p0, Lcom/dsh/mobile/n;->b0:Ljava/util/LinkedHashMap;

    .line 16
    .line 17
    iget-object v6, p0, Lcom/dsh/mobile/n;->c0:Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    iget-object v7, p0, Lcom/dsh/mobile/n;->d0:Ljava/util/LinkedHashSet;

    .line 20
    .line 21
    iget-object v8, p0, Lcom/dsh/mobile/n;->e0:Ljava/util/LinkedHashMap;

    .line 22
    .line 23
    iget-object v9, p0, Lcom/dsh/mobile/n;->f0:Ljava/util/Set;

    .line 24
    .line 25
    iget-object v10, p0, Lcom/dsh/mobile/n;->g0:Ljava/util/LinkedHashSet;

    .line 26
    .line 27
    iget-object v11, p0, Lcom/dsh/mobile/n;->h0:Ljava/util/LinkedHashSet;

    .line 28
    .line 29
    invoke-static/range {v0 .. v13}, Lcom/dsh/mobile/TaskKeepAliveService;->f(Lcom/dsh/mobile/TaskKeepAliveService;Lcom/dsh/mobile/TaskKeepAliveService$PollSnapshot;Ljava/util/LinkedHashMap;Ljava/util/ArrayList;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/Set;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashSet;Ljava/util/LinkedHashMap;Ljava/util/LinkedHashSet;)V

    .line 30
    .line 31
    .line 32
    return-void
.end method
