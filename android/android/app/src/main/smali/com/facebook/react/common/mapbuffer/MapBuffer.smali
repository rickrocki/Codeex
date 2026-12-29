.class public interface abstract Lcom/facebook/react/common/mapbuffer/MapBuffer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Iterable;
.implements Loj1;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/common/mapbuffer/MapBuffer$Companion;,
        Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;,
        Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Object;",
        "Ljava/lang/Iterable<",
        "Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;",
        ">;",
        "Loj1;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/common/mapbuffer/MapBuffer$Companion;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer$Companion;->$$INSTANCE:Lcom/facebook/react/common/mapbuffer/MapBuffer$Companion;

    .line 2
    .line 3
    sput-object v0, Lcom/facebook/react/common/mapbuffer/MapBuffer;->Companion:Lcom/facebook/react/common/mapbuffer/MapBuffer$Companion;

    .line 4
    .line 5
    return-void
.end method


# virtual methods
.method public abstract contains(I)Z
.end method

.method public abstract entryAt(I)Lcom/facebook/react/common/mapbuffer/MapBuffer$Entry;
.end method

.method public abstract getBoolean(I)Z
.end method

.method public abstract getCount()I
.end method

.method public abstract getDouble(I)D
.end method

.method public abstract getDoubleBuffer(I)[D
.end method

.method public abstract getInt(I)I
.end method

.method public abstract getIntBuffer(I)[I
.end method

.method public abstract getKeyOffset(I)I
.end method

.method public abstract getLong(I)J
.end method

.method public abstract getMapBuffer(I)Lcom/facebook/react/common/mapbuffer/MapBuffer;
.end method

.method public abstract getMapBufferList(I)Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)",
            "Ljava/util/List<",
            "Lcom/facebook/react/common/mapbuffer/MapBuffer;",
            ">;"
        }
    .end annotation
.end method

.method public abstract getString(I)Ljava/lang/String;
.end method

.method public abstract getType(I)Lcom/facebook/react/common/mapbuffer/MapBuffer$DataType;
.end method
