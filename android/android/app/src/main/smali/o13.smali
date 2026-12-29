.class public final Lo13;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lrj1;


# static fields
.field public static final b:Lo13;


# instance fields
.field public final synthetic a:Lfx1;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lo13;

    .line 2
    .line 3
    invoke-direct {v0}, Lo13;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lo13;->b:Lo13;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lfx1;

    .line 5
    .line 6
    const-string v1, "kotlin.Unit"

    .line 7
    .line 8
    sget-object v2, Ln13;->a:Ln13;

    .line 9
    .line 10
    invoke-direct {v0, v2, v1}, Lfx1;-><init>(Ljava/lang/Object;Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lo13;->a:Lfx1;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final deserialize(Leb0;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lo13;->a:Lfx1;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lfx1;->deserialize(Leb0;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method public final getDescriptor()Lak2;
    .locals 0

    .line 1
    iget-object p0, p0, Lo13;->a:Lfx1;

    .line 2
    .line 3
    invoke-virtual {p0}, Lfx1;->getDescriptor()Lak2;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method
